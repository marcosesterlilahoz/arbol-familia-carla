// Las casas Castillo y Cervera de Benaguasil y Llíria, sacadas del Boletín Oficial
// de la Provincia de Valencia. Gente real; ningún parentesco con la familia probado.
{
const {SRC,FAM}=globalThis.X,{N,X,CASA,arma}=globalThis.X.casas,A=FAM.arus;
const V='https://fondosdigitales.dival.es/pandora/viewer.vm?',BOP='Boletín Oficial de la Provincia de Valencia';
SRC.bop1877={t:'Contribuyentes y electores de Benaguasil, 1877',c:'las listas de 1877',d:BOP+', 1877',q:'Antonio Castillo Alonso, p. · Mariano Castillo Alonso, p. · Bernardo Castillo Ariño',u:V+'id=27537&view=general&lang=es&page=135'};
SRC.bop1868={t:'El censo de Benaguasil de 1868',c:'el censo de 1868',d:BOP+', 1868',q:'8 Antonio Castillo Inglés',u:V+'id=41339&view=general&lang=es&page=8'};
SRC.bop1900={t:'Altas y bajas del censo de Benaguasil, 1900',c:'el censo de 1900',d:BOP+', 1900',q:'Vicente Cervera Castillo · Germán Castillo Matamales · Cayetano Peiró Castillo',u:V+'id=32556&view=general&lang=es&page=2'};
SRC.bop1924={t:'Los cabezas de familia de Benaguasil, 1924',c:'la lista de 1924',d:BOP+', 1924. Lista de jurados',q:'Bautista Castillo Durá · Segismundo Castillo Herráez',u:V+'id=1116&view=general&lang=es&page=3'};
A.fuentes.push('bop1868','bop1877','bop1900','bop1924');

// --- Benaguasil, los más antiguos
N('bn_inges','Antonio Castillo Inglés',0,1843,'propietario','Benaguasil',['Es el Castillo más antiguo que hemos encontrado en Benaguasil: ya votaba en 1868, así que había nacido antes de 1843.'],['bop1868']);
N('bn_ant','Antonio Castillo Alonso',0,1850,'propietario','Benaguasil',['Sale en las listas de contribuyentes de 1877. Para pagar contribución había que tener tierras.'],['bop1877']);
N('bn_mar','Mariano Castillo Alonso',0,1852,'propietario','Benaguasil',['Hermano del anterior, casi seguro. En 1886 el Boletín lo da de baja.'],['bop1877']);
X('bn_alonso','¿…? Alonso','La madre de los Castillo Alonso','Lo sabemos por el segundo apellido de sus hijos.',1);
X('bn_pcast','¿…? Castillo','El padre de los Castillo Alonso','Lo sabemos por el primer apellido de sus hijos.',0);
CASA('arus',{t:'Los Castillo Alonso, 1877',a:'bn_pcast',b:'bn_alonso',k:[{a:'bn_ant'},{a:'bn_mar'}]});

N('bn_fper','Francisco Cervera Percha',0,1843,'','Benaguasil',['Los tres hermanos Cervera Percha salen juntos en el censo de 1868 y en las cuatro listas de 1877 a 1879.'],['bop1868']);
N('bn_mper','Manuel Cervera Percha',0,1845,'','Benaguasil',[''],['bop1868']);
N('bn_mrper','Mariano Cervera Percha',0,1847,'','Benaguasil',[''],['bop1868']);
X('bn_percha','¿…? Percha','La madre de los Cervera Percha','Lo sabemos por el segundo apellido de sus hijos.',1);
X('bn_pcerv','¿…? Cervera','El padre de los Cervera Percha','Lo sabemos por el primer apellido de sus hijos.',0);
CASA('arus',{t:'Los Cervera Percha, 1868',a:'bn_pcerv',b:'bn_percha',k:[{a:'bn_fper'},{a:'bn_mper'},{a:'bn_mrper'}]});

// --- el cruce de los dos apellidos, en Benaguasil
N('bn_vcc','Vicente Cervera Castillo',0,1875,'','Benaguasil',['Lleva los dos apellidos de la abuela Concepción, en el orden contrario. Entra en el censo de Benaguasil en 1900.','Que existan Cervera Castillo y Castillo Cervera en el mismo pueblo significa que las dos familias se casaban entre sí en los dos sentidos.'],['bop1900']);
N('bn_icc','Ignacio Cervera Castillo',0,1900,'','Benaguasil',['Paga contribución rústica en Benaguasil en 1934. Podría ser hijo o sobrino de Vicente.'],['bop1900']);
CASA('arus',{t:'Cervera Castillo, en Benaguasil',sueltos:0,n:[{a:'bn_vcc'},{a:'bn_icc'}]});

// --- las casas del siglo XX
N('bn_bdu','Bautista Castillo Durá',0,1885,'cabeza de familia','Benaguasil',['En 1924 lo sortearon como jurado, que era una lista de cabezas de familia del pueblo.'],['bop1924']);
N('bn_jdu','Juan Castillo Durá',0,1888,'','Benaguasil',[''],['bop1924']);
N('bn_mdu','Miguel Castillo Durá',0,1890,'','Benaguasil',[''],['bop1924']);
CASA('arus',{t:'Los Castillo Durá',sueltos:0,n:[{a:'bn_bdu'},{a:'bn_jdu'},{a:'bn_mdu'}]});
N('bn_vher','Vicente Castillo Herráez',0,1875,'','Benaguasil',[''],['bop1900']);
N('bn_eher','Ezequiel Castillo Herráez',0,1880,'','Benaguasil',['Ezequiel y Segismundo son nombres tan poco corrientes que refuerzan que fueran hermanos.'],['bop1900']);
N('bn_sher','Segismundo Castillo Herráez',0,1885,'cabeza de familia','Benaguasil',[''],['bop1924']);
CASA('arus',{t:'Los Castillo Herráez',sueltos:0,n:[{a:'bn_vher'},{a:'bn_eher'},{a:'bn_sher'}]});
N('bn_fbal','Francisco Antonio Castillo Balaguer',0,1870,'','Benaguasil',[''],['bop1900']);
N('bn_sbal','Salvador Castillo Balaguer',0,1875,'','Benaguasil',[''],['bop1900']);
N('bn_jbal','José María Castillo Balaguer',0,1886,'','Benaguasil',[''],['bop1900']);
CASA('arus',{t:'Los Castillo Balaguer',sueltos:0,n:[{a:'bn_fbal'},{a:'bn_sbal'},{a:'bn_jbal'}]});
arma();

A.caps.push({h:'Los Castillo de Benaguasil, desde 1868',p:[
 'El Boletín de la provincia publicaba cada pocos años la lista de los que votaban y de los que pagaban contribución, pueblo por pueblo y con los dos apellidos. Hemos vaciado las de Benaguasil.',
 'El Castillo más antiguo que sale es Antonio Castillo Inglés, que ya votaba en 1868. Después vienen casas enteras: los Castillo Alonso, los Castillo Durá, los Castillo Herráez, los Castillo Balaguer. Y Cervera a montones: los Cervera Percha, los Benlloch Cervera, los Puchán Castillo.',
 'Y lo que más importa: en Benaguasil hay también Cervera Castillo, con los dos apellidos de la abuela en orden contrario. Eso quiere decir que las dos familias se casaban entre sí, en los dos sentidos, en ese pueblo.',
 'Ninguno de estos hombres está probado como pariente. Pero si Concepción era de allí, su apellido salió de alguna de estas casas.'],s:['bop1868','bop1877','bop1900']});
}
{
const {SRC,FAM}=globalThis.X,{N,CASA,arma}=globalThis.X.casas,A=FAM.arus;
const V='https://fondosdigitales.dival.es/pandora/viewer.vm?';
SRC.bopLiria={t:'Los Castillo Cervera de Llíria, de 1882 a 1933',c:'las listas de Llíria',d:'Boletín Oficial de la Provincia de Valencia, 1882, 1911, 1923 y 1933',
 q:'254 Castillo Cervera, Manuel · Modesto Castillo Cervera · Pantaleón Castillo Cervera · Pascuala Castillo Cervera',u:V+'id=0000007004&view=general&lang=es&page=18'};
A.fuentes.push('bopLiria');
N('li_modesto','Modesto Castillo Cervera',0,1886,'','Llíria',['Sale en el censo electoral de Llíria de 1911. Por la edad, encaja justo en la generación de los bisabuelos de Carla.'],['bopLiria']);
N('li_panta','Pantaleón Castillo Cervera',0,1895,'','Llíria',['Consta como vecino de Llíria en 1923.'],['bopLiria']);
N('li_pascu','Pascuala Castillo Cervera',1,1900,'','Llíria',['Tenía casa en Llíria en 1933. Es la única mujer con los dos apellidos de la abuela que hemos encontrado en documentos antiguos.'],['bopLiria']);
CASA('arus',{t:'Castillo Cervera en Llíria, antes de la guerra',sueltos:1,n:[{a:'li_modesto'},{a:'li_panta'},{a:'li_pascu'}]});
arma();
A.caps.push({h:'El apellido doble sigue allí',p:[
 'Los dos apellidos de la abuela juntos, Castillo Cervera, aparecen muy pocas veces en cien años de Boletín. Y casi todas en el mismo sitio: Llíria y Benaguasil.',
 'El más antiguo es Manuel Castillo Cervera, contribuyente de Llíria en 1882. Luego Modesto, en el censo de 1911; Pantaleón, vecino en 1923; y Pascuala, con casa en Llíria en 1933. Por la edad, Modesto y Pantaleón caen justo en la generación de los bisabuelos de Carla.',
 'Y hay algo más, que no ponemos aquí porque se trata de gente que puede estar viva: en un edicto del Ayuntamiento de Benaguasil de los años ochenta figura una persona con el mismo nombre de pila y los mismos dos apellidos que la hermana de la abuela.',
 'No es una prueba. Pero de todas las pistas que hemos reunido, es la que más cerca está de serlo.'],s:['bopLiria']});
A.preg.unshift('En Benaguasil hay hoy gente que se apellida Castillo Cervera. ¿Se sabe en casa si son familia?');
}
