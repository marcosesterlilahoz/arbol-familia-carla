// Las personas, las fuentes y las dos ramas. Todo lo que la familia ha contado.
// Cada persona: n nombre, ap apellidos (si es ficha pequeña), rel qué es de Carla, cer certeza,
// y año, mote, d datos, p párrafos, s fuentes, r parientes, f foto, g galería.
// Certeza: si (documentado) · fam (lo ha contado la familia) · prob (muy probable) · hip (posible).
globalThis.X={SRC:{},P:{},FAM:{}};
{
const {SRC,P,FAM}=globalThis.X;

// ---------- FUENTES
SRC.familia={t:'Lo que ha contado la familia',c:'la familia',d:'Contado en diciembre de 2026',q:'',u:''};
SRC.ine={t:'Los apellidos en España, según el INE',c:'el INE',d:'Instituto Nacional de Estadística, estadística de apellidos',q:'',u:'https://www.ine.es/apellidos/'};

// ---------- PERSONAS
// viv:1 = ficha pequeña, solo el nombre: personas vivas de las que no investigamos nada.
const V=(k,n,ap,rel,r)=>P[k]={n,ap,rel,cer:'fam',viv:1,s:['familia'],r};
// mis:1 = sabemos que existió, pero no su nombre.
const X=(k,n,rel,p,r,fem)=>P[k]={n,rel,cer:'prob',mis:1,cl:'Existió seguro, falta su nombre',y:'',d:[],p:[p],s:[],r,fem};

// Los de hoy
V('carla','Carla','Arús Gómez','',[['Padres','javier'],['Padres','anaM'],['Hermano','pablo']]);
V('pablo','Pablo','Arús Gómez','',[['Padres','javier'],['Padres','anaM'],['Hermana','carla']]);
V('javier','Francisco Javier','Arús Castillo','El padre de Carla',[['Padres','abuelo1'],['Padres','abuela1'],['Se casó con','anaM'],['Hijos','carla'],['Hijos','pablo'],['Hermanos','monica'],['Hermanos','david']]);
V('anaM','Ana María','Gómez Navarro','La madre de Carla',[['Padres','abuelo2'],['Padres','abuela2'],['Se casó con','javier'],['Hijos','carla'],['Hijos','pablo'],['Hermana','mangeles']]);
V('monica','Mónica','Arús Castillo','',[['Padres','abuelo1'],['Padres','abuela1'],['Hermanos','javier'],['Hermanos','david']]);
V('david','David','Arús Castillo','',[['Padres','abuelo1'],['Padres','abuela1'],['Hermanos','javier'],['Hermanos','monica']]);
V('mangeles','María Ángeles','Gómez Navarro','',[['Padres','abuelo2'],['Padres','abuela2'],['Hermana','anaM']]);

// Los abuelos
V('abuelo1','Francisco','Arús Rodríguez','El abuelo paterno',[['Padres','bis1'],['Padres','bis2'],['Se casó con','abuela1'],['Hijos','javier'],['Hijos','monica'],['Hijos','david'],['Hermanos','aurelio'],['Hermanos','anaMaria']]);
V('abuela1','Concepción','Castillo Cervera','La abuela paterna',[['Padres','bis3'],['Padres','bis4'],['Se casó con','abuelo1'],['Hijos','javier'],['Hijos','monica'],['Hijos','david'],['Hermana','lina']]);
V('abuelo2','Felipe','Gómez Martínez','El abuelo materno',[['Padres','bis5'],['Padres','bis6'],['Se casó con','abuela2'],['Hijos','anaM'],['Hijos','mangeles'],['Hermano','dionisio']]);
V('abuela2','Ángeles','Navarro Cangas','La abuela materna',[['Padres','bis7'],['Padres','bis8'],['Se casó con','abuelo2'],['Hijos','anaM'],['Hijos','mangeles']]);
V('aurelio','Aurelio','Arús Rodríguez','',[['Padres','bis1'],['Padres','bis2'],['Hermanos','abuelo1'],['Hermanos','anaMaria']]);
V('anaMaria','Ana María','Arús Rodríguez','',[['Padres','bis1'],['Padres','bis2'],['Hermanos','abuelo1'],['Hermanos','aurelio']]);
V('lina','Lina','Castillo Cervera','',[['Padres','bis3'],['Padres','bis4'],['Hermana','abuela1']]);
V('dionisio','Dionisio','Gómez Martínez','',[['Padres','bis5'],['Padres','bis6'],['Hermano','abuelo2']]);

// Los bisabuelos: existieron seguro, por los apellidos de sus hijos. Faltan sus nombres.
const B=[['bis1','¿…? Arús','El padre de Francisco','abuelo1',0,['abuelo1','aurelio','anaMaria']],
 ['bis2','¿…? Rodríguez','La madre de Francisco','abuelo1',1,['abuelo1','aurelio','anaMaria']],
 ['bis3','¿…? Castillo','El padre de Concepción','abuela1',0,['abuela1','lina']],
 ['bis4','¿…? Cervera','La madre de Concepción','abuela1',1,['abuela1','lina']],
 ['bis5','¿…? Gómez','El padre de Felipe','abuelo2',0,['abuelo2','dionisio']],
 ['bis6','¿…? Martínez','La madre de Felipe','abuelo2',1,['abuelo2','dionisio']],
 ['bis7','¿…? Navarro','El padre de Ángeles','abuela2',0,['abuela2']],
 ['bis8','¿…? Cangas','La madre de Ángeles','abuela2',1,['abuela2']]];
for(const [k,n,rel,h,fem,hijos] of B){
 const ap=n.replace('¿…? ','');
 X(k,n,rel,`Lo sabemos por el apellido de sus hijos: ${ap}. En España cada persona lleva el primer apellido del padre y el primero de la madre, así que este apellido tuvo que venir de aquí. Falta su nombre, y de qué pueblo era.`,hijos.map(x=>['Hijos',x]),fem);
}
for(const [a,b] of [['bis1','bis2'],['bis3','bis4'],['bis5','bis6'],['bis7','bis8']]){P[a].r.unshift(['Se casó con',b]);P[b].r.unshift(['Se casó con',a])}

// ---------- LAS DOS RAMAS
const base=(clase)=>({clase,titulo:'El árbol',lead:'Toca a cualquiera para abrir su ficha. Desde ella se salta a sus parientes.',
 caps:[],tiempo:[],recuerdos:[],album:[],fuentes:['familia','ine'],preg:[],lin:[],bodas:[],origen:null,linaje:null,
 limite:'Todavía no sabemos de qué pueblos viene la familia. Es lo primero que hay que averiguar, y está explicado en «Para preguntar».'});
FAM.arus={...base('b'),pueblo:'los Arús',cabeza:'Los Arús y los Castillo',foto:'portada-arus',th:'La historia de los Arús'};
FAM.gomez={...base('c'),pueblo:'los Gómez',cabeza:'Los Gómez y los Navarro',foto:'portada-gomez',th:'La historia de los Gómez'};
}
