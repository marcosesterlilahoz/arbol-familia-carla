// El Registro Civil de Requena, 1837-1870. Cinco familias de tres generaciones,
// leídas a mano sobre el manuscrito. Nadie probado como pariente.
{
const {SRC,FAM}=globalThis.X,{N,CASA,arma}=globalThis.X.casas,G=FAM.gomez;
const RC='https://requena.es/sites/www.requena.es/files/Departamentos/archivo/registrocivil/registros.html';
SRC.rc1841={t:'Una boda de 1841 con los cuatro abuelos nombrados',c:'el libro de matrimonios de 1841',
 d:'Registro Civil de Requena, libro de matrimonios, abril de 1841. Escaneado por el Ayuntamiento y leído a mano: no tiene capa de texto',
 q:'Bonifacio Gómez, de 34 años, viudo, hijo de Genaro Gómez y Romualda Díez',u:RC};
SRC.rc1840={t:'Cervera y Navarro juntos en Requena, 1840',c:'el libro de 1840',
 d:'Registro Civil de Requena, 17 de octubre de 1840, parroquia de San Salvador',
 q:'Sinforosa Cerbera, 30 años, hija de Fernando Cerbera y María Navarro',u:RC};
G.fuentes.push('rc1841','rc1840');

// --- la boda Gómez x Martínez de 1841, con tres generaciones
N('rc_tomas','Tomás Gómez',0,1750,'','Requena',['Es la persona más antigua de todo este árbol. Lo nombra, como bisabuelo del novio, una partida de matrimonio de Requena de abril de 1841.'],['rc1841']);
N('rc_joaquina','Joaquina Calomarde',1,1755,'','Requena',['Su mujer.'],['rc1841']);
N('rc_ignacio','Ignacio Díez',0,1755,'','Requena',[''],['rc1841']);
N('rc_juanam','Juana María García',1,1760,'','Requena',[''],['rc1841']);
N('rc_genaro','Genaro Gómez',0,1780,'','Requena',['Hijo de Tomás y Joaquina, y padre de Bonifacio.'],['rc1841']);
N('rc_romualda','Romualda Díez',1,1785,'','Requena',['Hija de Ignacio y Juana María.'],['rc1841']);
N('rc_bonifacio','Bonifacio Gómez',0,1807,'','Requena',['Se casó en abril de 1841, con treinta y cuatro años. Era viudo: se casaba por segunda vez.'],['rc1841']);
N('rc_eusebia','Eusebia Juana Martínez',1,1817,'','Requena',['Tenía veinticuatro años cuando se casó con Bonifacio. Sus apellidos juntos, Gómez y Martínez, son los mismos que los del abuelo Felipe, noventa años después.'],['rc1841']);
N('rc_pablo','Pablo Martínez',0,1790,'','Requena',['Padre de Eusebia.'],['rc1841']);
N('rc_angela','Ángela Valero',1,1793,'','Requena',['Madre de Eusebia.'],['rc1841']);
N('rc_manuelm','Manuel Martínez',0,1760,'','Requena',[''],['rc1841']);
N('rc_casilda','Casilda Carrascosa',1,1765,'','Requena',[''],['rc1841']);
N('rc_fernandov','Fernando Valero',0,1762,'','Requena',[''],['rc1841']);
N('rc_mariana','Mariana Morales',1,1768,'','Requena',[''],['rc1841']);
CASA('gomez',{t:'Una boda de Requena de 1841, con los cuatro abuelos',a:'rc_bonifacio',b:'rc_eusebia',s:1,
 n:[{a:'rc_genaro'},{a:'rc_romualda'},{a:'rc_pablo'},{a:'rc_angela'},{a:'rc_tomas'},{a:'rc_joaquina'},{a:'rc_ignacio'},{a:'rc_juanam'},{a:'rc_manuelm'},{a:'rc_casilda'},{a:'rc_fernandov'},{a:'rc_mariana'}]});

// --- Cervera y Navarro en Requena
N('rc_fernando','Fernando Cerbera',0,1780,'','Requena',['Escrito «Cerbera», con be. Casado con una Navarro: los dos apellidos juntos, en Requena, hacia 1805.'],['rc1840']);
N('rc_marian','María Navarro',1,1785,'','Requena',['Su mujer.'],['rc1840']);
N('rc_sinforosa','Sinforosa Cerbera',1,1810,'','Requena',['Hija de los dos. Se casó el 17 de octubre de 1840, en la parroquia de San Salvador, con treinta años.'],['rc1840']);
CASA('gomez',{t:'Cervera y Navarro, en Requena, 1840',a:'rc_fernando',b:'rc_marian',k:[{a:'rc_sinforosa',c:1}]});
N('rc_juanc','Juan Cervera',0,1844,'','de Chelva, casado en Requena',['Se casó en Requena en 1867, con veintitrés años. Era natural de Chelva, un pueblo de la sierra. Es otra prueba de que había Cervera subiendo y bajando entre la comarca de Requena y el Camp de Túria.'],['rc1840']);
CASA('gomez',{t:'Y uno que vino de Chelva',sueltos:1,n:[{a:'rc_juanc'}]});
arma();

G.caps.push({h:'Mil ochocientos cuarenta y uno: cinco generaciones de golpe',p:[
 'El Ayuntamiento de Requena ha escaneado sus libros del Registro Civil de 1837 a 1870 y los ha puesto gratis en internet. Son manuscritos, sin transcribir, y hay que leerlos a ojo página a página. Se han leído doscientas.',
 'Ahí está la mejor página de toda la búsqueda. En abril de 1841 se casaron Bonifacio Gómez, de treinta y cuatro años y viudo, y Eusebia Juana Martínez, de veinticuatro. Gómez y Martínez: los dos apellidos del abuelo Felipe, noventa años antes.',
 'Y la partida, como se hacía entonces, nombra también a sus padres y a sus cuatro abuelos: Genaro Gómez y Romualda Díez, Pablo Martínez y Ángela Valero, Tomás Gómez y Joaquina Calomarde, Ignacio Díez y Juana María García, Manuel Martínez y Casilda Carrascosa, Fernando Valero y Mariana Morales.',
 'Tomás Gómez tuvo que nacer hacia 1750. Es la persona más antigua de todo este árbol, y salió de una sola página.',
 'Que ninguno esté probado como pariente no quita lo que enseña: así están los papeles, y así se puede llegar hasta el siglo XVIII si alguien va a buscarlos.'],s:['rc1841']});
G.preg.push('En el Registro Civil de Requena, ¿aparece la boda de los padres de Felipe y Dionisio? Los libros de 1837 a 1870 están escaneados y gratis; los siguientes hay que pedirlos.');
}
