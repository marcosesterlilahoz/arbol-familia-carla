// Las otras casas: gente de verdad, de los pueblos de la familia, sacada de censos y
// boletines. NO está probado que sean parientes: son vecinos con nuestros apellidos.
{
const {SRC,FAM}=globalThis.X,{N,X,CASA,arma}=globalThis.X.casas,A=FAM.arus,G=FAM.gomez;
const BOP='Boletín Oficial de la Provincia de Valencia, digitalizado por la Diputación';
SRC.padron1857={t:'El padrón de Requena de 1857',c:'el padrón de 1857',d:BOP+'. 352 páginas, casa por casa, con la edad y el oficio de cada vecino',
 q:'Padrón de los habitantes que en la noche del día 21 de Mayo pernoctaron en esta Ciudad de Requena',u:'https://fondosdigitales.dival.es/pandora/viewer.vm?id=69584&view=censos&lang=es'};
SRC.liria1882={t:'La lista de electores de Llíria, 1882',c:'la lista de 1882',d:BOP+', 4 de octubre de 1882, página 18',
 q:'254 Castillo Cervera, Manuel. · 142 Cervera Castillo, Mauricio. · 199 Cervera Castillo, Vicente. · 268 Cervera Castillo, Matías.',u:'https://fondosdigitales.dival.es/pandora/viewer.vm?id=7004&view=general&lang=es&page=18'};
SRC.liria1911={t:'El censo electoral de Llíria, 1911',c:'el censo de 1911',d:BOP+', 23 de mayo de 1911, página 15',q:'Modesto Castillo Cervera · Ramón Cervera Castillo',u:'https://fondosdigitales.dival.es/pandora/viewer.vm?id=41990&view=general&lang=es&page=15'};
SRC.benag1646={t:'El vecindario de 1646',c:'el vecindario de 1646',d:'Transcripción de raicesreinovalencia.com. Es el de La Pobla de Vallbona, que entonces se llamaba «als. de Beniguacil»',
 q:'Jh. miguel martines. Jh. Viuda de Batiste martines',u:'https://www.raicesreinovalencia.com/sala/censos/manuscritos/1646/benaguacil_1646.pdf'};
SRC.requena1859={t:'Un Gómez Martínez firma en el Ayuntamiento de Requena, 1859',c:'un pliego de 1859',d:BOP,q:'1859.—Genaro Gómez Martínez.— Por su mandado: Isidoro de Escobar',u:'https://fondosdigitales.dival.es/pandora/viewer.vm?id=37979&view=general&lang=es&page=3'};
A.fuentes.push('liria1882','liria1911','benag1646');G.fuentes.push('padron1857','requena1859');
A.tcasas='Castillo y Cervera por el Camp de Túria';A.ecasas='Entre 1646 y 1911';A.icasas='Las casas del pueblo';
G.tcasas='Las casas de Requena en 1857';G.ecasas='En 1857';G.icasas='Las casas de Requena';

// ---------- REQUENA, PADRÓN DE 1857: familias enteras, con la casa y el oficio
const P57=['padron1857'];
N('r_isidro','Isidro Pérez y Atienza',0,1813,'labrador','',['En el padrón de 1857 tenía 44 años. Vivía con su mujer y seis hijos: la casa más grande que hemos encontrado con un apellido nuestro.'],P57);
N('r_agustina','María Agustina Navarro y Herrero',1,1812,'','',['Tenía 45 años. Sus seis hijos llevan Navarro de segundo apellido, igual que la abuela Ángeles.'],P57);
for(const [k,n,f,y] of [['r_h1','Felicia Pérez y Navarro',1,1836],['r_h2','Casimiro Pérez y Navarro',0,1837],['r_h3','Pedro Pérez y Navarro',0,1839],['r_h4','Nicolás Pérez y Navarro',0,1844],['r_h5','Tomasa Pérez y Navarro',1,1846],['r_h6','Cleta Pérez y Navarro',1,1853]])
 N(k,n,f,y,'','',[''],P57);
CASA('gomez',{t:'La casa de los Pérez Navarro',a:'r_isidro',b:'r_agustina',s:1,k:[{a:'r_h1',c:1},{a:'r_h2',c:1},{a:'r_h3',c:1},{a:'r_h4',c:1},{a:'r_h5',c:1},{a:'r_h6',c:1}]});

N('r_antonio','Antonio Gómez y García',0,1832,'jornalero','',['Veinticinco años en 1857, recién casado. Un Gómez casado con una Navarro: los dos apellidos del abuelo y de la abuela maternos, juntos en Requena, ochenta años antes de que ellos nacieran.'],P57);
N('r_maria','María Navarro y López',1,1834,'','',['Veintitrés años en 1857.'],P57);
CASA('gomez',{t:'Un Gómez casado con una Navarro',a:'r_antonio',b:'r_maria',s:1});

N('r_gines','Ginés Martínez y García',0,1797,'jornalero','',['Sesenta años en 1857. Nació cuando aún reinaba Carlos IV.'],P57);
N('r_mariag','María García y Pardo',1,1797,'','',['También sesenta años.'],P57);
CASA('gomez',{t:'Los Martínez García',a:'r_gines',b:'r_mariag',s:1});

N('r_aniceto','Aniceto Martínez y González',0,1835,'labrador','',['Veintidós años, soltero, y vivía con otro Martínez González de la misma edad: o mellizos, o la edad está redondeada.'],P57);
N('r_herme','Hermenegildo Martínez y González',0,1835,'labrador','',['La misma edad que Aniceto y los mismos apellidos.'],P57);
N('r_tomas','Tomás Martínez y Tolo',0,1841,'pastor','',['Dieciséis años y ya pastor, en la misma casa.'],P57);
CASA('gomez',{t:'Los Martínez de la misma casa',sueltos:0,n:[{a:'r_aniceto'},{a:'r_herme'},{a:'r_tomas'}]});

N('r_nicolas','Nicolás Carrasco y Gómez',0,1779,'tejedor','',['Setenta y ocho años en 1857: es la persona más antigua de todo este árbol, nacida en el siglo XVIII. Era tejedor, y vivía con Tomasa Labara, de setenta.'],P57);
N('r_juan','Juan Molina y Navarro',0,1812,'corredor','',['Cuarenta y cinco años, viudo. Un corredor era el que casaba a compradores y vendedores en el mercado.'],P57);
N('r_genaro','Genaro Gómez Martínez',0,1839,'escribano','',['En 1859 firma un pliego del Ayuntamiento de Requena junto al alcalde. Lleva los dos apellidos del abuelo Felipe, ochenta años antes.'],['requena1859']);
CASA('gomez',{t:'Otros vecinos de Requena',sueltos:1,n:[{a:'r_nicolas'},{a:'r_juan'},{a:'r_genaro'}]});

// ---------- LLÍRIA, 1882 Y 1911: el apellido doble de la abuela Concepción
const L82=['liria1882'],L11=['liria1911'];
N('l_manuel','Manuel Castillo Cervera',0,1857,'','Llíria',['Es el número 254 de la lista de electores de Llíria de 1882. Lleva exactamente los dos apellidos de la abuela Concepción, y Llíria está pegada a Benaguasil.','Para votar en 1882 había que tener veinticinco años, así que nació antes de 1857.'],L82);
N('l_mauricio','Mauricio Cervera Castillo',0,1857,'','Llíria',['Número 142 de la misma lista. Lleva los dos apellidos al revés que Concepción: señal de que las dos familias se casaban entre sí.'],L82);
N('l_vicente','Vicente Cervera Castillo',0,1857,'','Llíria',['Número 199.'],L82);
N('l_matias','Matías Cervera Castillo',0,1857,'','Llíria',['Número 268.'],L82);
N('l_gaspar','Gaspar Castillo Civera',0,1857,'','Llíria',['Número 200. «Civera» y «Cervera» son el mismo apellido escrito de dos maneras.'],L82);
N('l_matias2','Matías Castillo Civera',0,1857,'','Llíria',['Número 182.'],L82);
N('l_modesto','Modesto Castillo Cervera',0,1888,'','Llíria',['Casi treinta años después, en 1911, el apellido doble sigue en Llíria.'],L11);
N('l_ramon','Ramón Cervera Castillo',0,1888,'','Llíria',['En la misma lista de 1911, unas líneas antes que Modesto.'],L11);
CASA('arus',{t:'Los Castillo Cervera de Llíria, en 1882',sueltos:1,n:[{a:'l_manuel'},{a:'l_mauricio'},{a:'l_vicente'},{a:'l_matias'},{a:'l_gaspar'},{a:'l_matias2'}]});
CASA('arus',{t:'Y en 1911 seguían allí',sueltos:1,n:[{a:'l_modesto'},{a:'l_ramon'}]});

// ---------- 1646
N('b_miguel','Miguel Martines',0,0,'cabeza de casa','',['Sale en el vecindario de 1646, escrito a la valenciana: «Jh.» delante quiere decir «Jaume», o sea casa.'],['benag1646']);
N('b_viuda','La viuda de Batiste Martines',1,0,'cabeza de casa','',['Llevaba la casa ella sola. En aquellas listas las viudas salen con el nombre del marido.'],['benag1646']);
N('b_vicent','Vicent Martines',0,0,'cabeza de casa','',[''],['benag1646']);
N('b_gomes','Miguel Gomes',0,0,'cabeza de casa','',['Gomes es como se escribía Gómez en valenciano.'],['benag1646']);
CASA('arus',{t:'Cuatro casas de 1646',sueltos:1,n:[{a:'b_miguel'},{a:'b_viuda'},{a:'b_vicent'},{a:'b_gomes'}]});
arma();
}
