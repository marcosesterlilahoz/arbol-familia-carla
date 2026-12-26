// La pregunta de los tres pueblos, con los números honestos.
{
const {SRC,FAM}=globalThis.X,{N,CASA,arma}=globalThis.X.casas,A=FAM.arus;
SRC.liria1882={t:'Los 1.339 electores de Llíria de 1882',c:'la lista de Llíria',
 d:'Boletín Oficial de la Provincia de Valencia, 4 de octubre de 1882, páginas 17 a 21. Leída sobre la imagen, porque el impreso distingue Cervera de Civera y el texto automático no',
 q:'254 Castillo Cervera, Manuel · 142 Cervera Castillo, Mauricio · 199 Cervera Castillo, Vicente',
 u:'https://fondosdigitales.dival.es/pandora/viewer.vm?id=0000007004&page=17&view=general&lang=es'};
SRC.vilam={t:'Un Castillo Cervera en Vilamarxant, 1923',c:'la lista de Vilamarxant',
 d:'Boletín Oficial de la Provincia de Valencia, 1 de agosto de 1923, página 3. Lista de jurados del partido de Llíria',
 q:'137, Valentín Castillo Cervera',u:'https://fondosdigitales.dival.es/pandora/viewer.vm?id=23164&view=general&lang=es'};
A.fuentes.push('liria1882','vilam');
N('v_valentin','Valentín Castillo Cervera',0,1880,'','Vilamarxant',['Los dos apellidos de la abuela, en el mismo orden, en Vilamarxant en 1923. Vilamarxant está pegado a Benaguasil.'],['vilam']);
N('l_manuelcc','Manuel Castillo Cervera',1-1,1850,'','Llíria',['Es el Castillo Cervera más antiguo que hemos encontrado en ningún sitio: contribuyente de Llíria en 1882, número 254 de la lista.','En las listas de 1877, 1878, 1879 y 1887 el mismo hombre figura como «Castillo Civera». El propio Boletín demuestra en 1886 que Civera y Cervera eran el mismo apellido escrito de dos maneras.'],['liria1882']);
N('l_mauricio','Mauricio Cervera Castillo',0,1848,'','Llíria',['En la lista de Llíria de 1882 hay cuatro hermanos Cervera Castillo: Mauricio, Juan, Ramón y Matías, con los números 142, 171, 183 y 268.'],['liria1882']);
N('l_juan2','Juan Cervera Castillo',0,1850,'','Llíria',[''],['liria1882']);
N('l_ramon2','Ramón Cervera Castillo',0,1852,'','Llíria',[''],['liria1882']);
N('l_matias','Matías Cervera Castillo',0,1854,'','Llíria',[''],['liria1882']);
CASA('arus',{t:'Los Cervera Castillo de Llíria, 1882',sueltos:0,n:[{a:'l_mauricio'},{a:'l_juan2'},{a:'l_ramon2'},{a:'l_matias'}]});
CASA('arus',{t:'Los dos apellidos juntos, en su orden',sueltos:1,n:[{a:'l_manuelcc'},{a:'v_valentin'}]});
arma();
A.caps.push({h:'¿De cuál de los tres pueblos?',p:[
 'Aquí hay que ser honrados. Al principio todo apuntaba a Benaguasil, pero cuando se miran bien los números aparecen tres pueblos posibles, los tres pegados unos a otros.',
 'Por un lado está quién vive hoy en cada sitio. Hay pueblos de esa sierra con muchísimos más Cervera que Benaguasil: en Loriguilla son ciento treinta y siete de cada mil, en Chulilla ciento treinta y tres. Pero en ninguno de ellos hay Castillo suficientes para que salga la pareja. Para que coincidan los dos apellidos solo quedan Benaguasil y Vilamarxant.',
 'Por otro lado está lo que dicen los papeles antiguos, y ahí gana Llíria: es donde aparece el Castillo Cervera más antiguo, Manuel, en 1882, y cuatro hermanos Cervera Castillo en la misma lista. Aunque eso también engaña, porque Llíria era cabeza de partido y salía más en el Boletín.',
 'Juntando las dos cuentas: Benaguasil algo menos de la mitad, Llíria casi un tercio, Vilamarxant un cuarto. Ninguno probado.',
 'Lo que lo resolvería es una boda: un Castillo casándose con una Cervera entre 1890 y 1930, en el registro civil o en los libros de una de esas tres parroquias. Eso ya no está en internet; hay que ir.'],s:['liria1882','vilam']});
A.preg.unshift('¿Era la abuela Concepción de Benaguasil, de Llíria o de Vilamarxant? Los tres están pegados y en los tres hay Castillo Cervera.');
}
