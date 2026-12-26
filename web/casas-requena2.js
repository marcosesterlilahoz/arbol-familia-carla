// Gente de Requena y Utiel con nombre y apellidos, sacada de la Gaceta de Madrid.
// Nadie probado como pariente: son vecinos de los pueblos de la familia.
{
const {SRC,FAM}=globalThis.X,{N,CASA,arma}=globalThis.X.casas,G=FAM.gomez;
SRC.gaz1892={t:'Vecinos de Utiel y de Requena, 1892',c:'la Gaceta de 1892',d:'Gaceta de Madrid, 16 de enero de 1892, página 177',
 q:'Atanasio Navarro Sancho, vecino de Utiel; Vicente Jiménez Pardo […] de Requena',u:'https://www.boe.es/datos/pdfs/BOE//1892/016/A00173-00179.pdf'};
SRC.gaz1893={t:'Una casa de Utiel con ocho hijos, 1893',c:'la Gaceta de 1893',d:'Gaceta de Madrid, 1893, páginas 570-572',
 q:'casado con Salvadora Ferrando Rivelles […] sus hijos Luis, Tadeo, Pilar, Toribia, Bienvenida Tadea, Vicente Judas Tadeo, Hormidas-Eusebio y Milagro',u:'https://www.boe.es/datos/pdfs/BOE//1893/225/A00570-00572.pdf'};
SRC.gaz1896={t:'Una viuda de Requena y sus cuatro hijos, 1896',c:'la Gaceta de 1896',d:'Gaceta de Madrid, 31 de diciembre de 1896, página 1285',
 q:'Doña Elisa García de Leonardo é Ibáñez, dedicada á sus labores, vecina de Requena',u:'https://www.boe.es/datos/pdfs/BOE//1896/366/A01281-01286.pdf'};
G.fuentes.push('gaz1892','gaz1893','gaz1896');

N('q_atanasio','Atanasio Navarro Sancho',0,1870,'','Utiel',['Es el Navarro más antiguo que hemos podido ver con nombre y dos apellidos en la comarca de Requena. Sale en la Gaceta de Madrid en 1892, como vecino de Utiel.'],['gaz1892']);
N('q_nicolasa','Nicolasa Ibáñez y Plandolid',1,1865,'','Requena',['Viuda, con cuatro hijos, en 1896. Es de las pocas veces que un papel oficial dice en voz alta que una mujer llevaba la casa.'],['gaz1896']);
for(const [k,n,f,y,o] of [['q_elisa','Elisa García de Leonardo é Ibáñez',1,1875,'sus labores'],['q_jose','José García de Leonardo é Ibáñez',0,1876,'estudiante'],['q_fco','Francisco García de Leonardo é Ibáñez',0,1880,''],['q_carmen','Carmen García de Leonardo é Ibáñez',1,1882,'']])
 N(k,n,f,y,o,'Requena',['Hijo de Nicolasa. El documento de 1896 los nombra a los cuatro y dice que los dos pequeños eran menores de edad.'],['gaz1896']);
CASA('gomez',{t:'La casa de la viuda Nicolasa, 1896',a:'q_nicolasa',k:[{a:'q_elisa',c:1},{a:'q_jose',c:1},{a:'q_fco',c:1},{a:'q_carmen',c:1}]});

N('q_tomas','Tomás de San José',0,1856,'comerciante','Utiel',['Tenía treinta y siete años en 1893 y ocho hijos. Pidió cambiarse el apellido, porque «de San José» era el que se ponía a los niños criados en la inclusa.'],['gaz1893']);
N('q_salva','Salvadora Ferrando Rivelles',1,1860,'','Utiel',['Su mujer, y madre de los ocho.'],['gaz1893']);
N('q_ocho','Luis, Tadeo, Pilar, Toribia, Bienvenida, Vicente, Hormidas y Milagro',0,0,'','Utiel',['Los ocho hijos, nombrados uno a uno en el papel de 1893. Fíjate en los nombres: Toribia, Hormidas, Bienvenida Tadea. Así se llamaba la gente entonces.'],['gaz1893']);
CASA('gomez',{t:'Ocho hermanos en Utiel, 1893',a:'q_tomas',b:'q_salva',s:1,k:[{a:'q_ocho',c:1}]});
N('q_emilio','Emilio García y Claramunt',0,1865,'juez municipal','Requena',['Abogado y juez municipal de Requena en 1893.'],['gaz1896']);
N('q_atanasio2','Vicente Jiménez Pardo',0,1870,'','Requena',[''],['gaz1892']);
N('q_juan','Juan Troy Tomás',0,1870,'','Requena',[''],['gaz1892']);
CASA('gomez',{t:'Otros vecinos de la comarca',sueltos:1,n:[{a:'q_atanasio'},{a:'q_emilio'},{a:'q_atanasio2'},{a:'q_juan'}]});
arma();
G.caps.push({h:'Cómo se llamaba la gente entonces',p:[
 'Buscando a los Gómez y a los Navarro han ido apareciendo vecinos de Requena y de Utiel con nombre y apellidos, en papeles de hace más de cien años. No sabemos si son familia, pero cuentan cómo era aquello.',
 'En 1893, un comerciante de Utiel pidió cambiarse el apellido: se llamaba Tomás de San José, que era el apellido que se les ponía a los niños criados en la inclusa. Tenía treinta y siete años, una mujer, Salvadora, y ocho hijos. El papel los nombra a todos: Luis, Tadeo, Pilar, Toribia, Bienvenida Tadea, Vicente Judas Tadeo, Hormidas-Eusebio y Milagro.',
 'Leer esos ocho nombres seguidos dice más de cómo se vivía allí que cualquier estadística.'],s:['gaz1893']});
}
