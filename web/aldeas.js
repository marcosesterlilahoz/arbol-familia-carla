// Las aldeas de Requena, y la gente que vivía en ellas.
{
const {SRC,FAM}=globalThis.X,{N,CASA,arma}=globalThis.X.casas,G=FAM.gomez;
SRC.madoz={t:'Las aldeas de Requena, contadas una a una en 1849',c:'el diccionario de Madoz',
 d:'Pascual Madoz, Diccionario geográfico-estadístico-histórico de España, tomo XIII, páginas 420 a 424',
 q:'San Antonio 192 vecinos, Derramador 111, Albosa 82, Campo Arcís 81, Casa de Lázaro 70, Pedrones 61, Villar de Olmos 46, Hortunas 41, Rebollar 40, La Portera 35',
 u:'https://archive.org/stream/diccionariogeogr13mado/diccionariogeogr13mado_djvu.txt'};
SRC.req1877={t:'La lista de electores de Requena de 1877',c:'la lista de 1877',
 d:'Boletín Oficial de la Provincia de Valencia, 8 de noviembre de 1877, página 73',
 q:'Agustín Gómez Martínez · Francisco Gómez Navarro · Higinio Gómez Navarro',
 u:'https://fondosdigitales.dival.es/pandora/viewer.vm?id=14671&view=general&lang=es&page=73'};
G.fuentes.push('madoz','req1877');

N('al_agustin','Agustín Gómez Martínez',0,1845,'','Requena',['Sale en la lista de electores de Requena de 1877. Lleva los dos apellidos del abuelo Felipe, en el mismo orden, ochenta años antes.'],['req1877']);
N('al_fco','Francisco Gómez Navarro',0,1845,'','Requena',['Gómez Navarro, como la madre de Carla. En la misma lista de 1877 hay dos.'],['req1877']);
N('al_higinio','Higinio Gómez Navarro',0,1848,'','Requena',['El otro. Probablemente hermano del anterior.'],['req1877']);
N('al_dionisio','Dionisio Gómez Carrasco',0,1850,'','Requena',['En los papeles de Requena el nombre Dionisio sale una y otra vez entre los Gómez, generación tras generación. El hermano del abuelo Felipe se llamaba así.'],['req1877']);
CASA('gomez',{t:'Los Gómez de Requena en 1877',sueltos:1,n:[{a:'al_agustin'},{a:'al_fco'},{a:'al_higinio'},{a:'al_dionisio'}]});
arma();

G.caps.push({h:'Requena no es un pueblo, son diez',p:[
 'Requena tiene el término municipal más grande de todo el País Valenciano, y la gente no vivía solo en el casco: vivía repartida en aldeas, a horas de camino unas de otras.',
 'En 1849, el diccionario de Madoz las contó una por una. San Antonio tenía 192 vecinos; el Derramador, 111; la Albosa, 82; Campo Arcís, 81; la Casa de Lázaro, 70; los Pedrones, 61; Villar de Olmos, 46; Hortunas, 41; el Rebollar, 40; la Portera, 35. Entre todas, setecientos cincuenta y nueve de los dos mil seiscientos dieciséis vecinos del término.',
 'Eso importa para buscar: si la familia era de una aldea, sus bautismos no están en la parroquia del casco, sino en la que le tocara a su aldea. Y el abuelo Dionisio figuraba en Batadejos, que es otro de esos pagos.',
 'Y en la lista de electores de 1877 ya hay un Agustín Gómez Martínez, con los dos apellidos del abuelo Felipe, y dos Gómez Navarro, con los dos de su hija.'],s:['madoz','req1877']});
G.tiempo.push({y:'1849',t:'Requena, diez aldeas y dos mil seiscientos vecinos',d:'Madoz cuenta el término casa por casa: setecientos cincuenta y nueve vecinos viven fuera del casco, repartidos en diez aldeas.',u:SRC.madoz.u,n:0});
G.preg.push('¿De qué aldea de Requena era la familia? Batadejos, San Antonio, Campo Arcís, el Derramador… De eso depende en qué parroquia están sus bautismos.');
}
