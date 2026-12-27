// La primera mitad del padrón de Requena de 1857: otras seis mil personas.
{
const {SRC,FAM}=globalThis.X,{N,CASA,arma}=globalThis.X.casas,G=FAM.gomez;
SRC.padron57a={t:'El padrón de Requena de 1857, primera mitad',c:'el padrón de 1857',
 d:'Diputació de València. Las 176 primeras páginas, asientos 1 a 6.071, leídas a mano una por una',
 q:'Perfecta Martínez Luján, 40 años, viuda, labradora',u:'https://fondosdigitales.dival.es/pandora/viewer.vm?id=69584&view=censos&lang=es'};
G.fuentes.push('padron57a');
N('pa_perfecta','Perfecta Martínez Luján',1,1817,'labradora','Requena',
 ['Cuarenta años en 1857, viuda, y el padrón la apunta como labradora: llevaba la tierra ella.',
  'Vivía con sus cuatro hijos, que se apellidaban Gómez y Martínez, los dos apellidos del abuelo Felipe: Gregoria de veinte años, Restituto de diecinueve, Juan Antonio de dieciséis y Francisco de siete.',
  'De todas las casas que hemos encontrado, esta es la que más se parece a lo que luego fue esta familia.'],['padron57a']);
N('pa_gregoria','Gregoria Gómez y Martínez',1,1837,'','Requena',[''],['padron57a']);
N('pa_restituto','Restituto Gómez y Martínez',0,1838,'','Requena',[''],['padron57a']);
N('pa_juanant','Juan Antonio Gómez y Martínez',0,1841,'','Requena',[''],['padron57a']);
N('pa_francisco','Francisco Gómez y Martínez',0,1850,'','Requena',[''],['padron57a']);
CASA('gomez',{t:'La casa de Perfecta, la viuda labradora',a:'pa_perfecta',
 k:[{a:'pa_gregoria',c:1},{a:'pa_restituto',c:1},{a:'pa_juanant',c:1},{a:'pa_francisco',c:1}]});
N('pa_fco2','Francisco Gómez y Pérez',0,1825,'pastor','Requena',['Pastor, casado con Josefa Martínez Arenas. Su niña, de un año, se llamaba María Gómez y Martínez.'],['padron57a']);
N('pa_josefa','Josefa Martínez Arenas',1,1828,'','Requena',[''],['padron57a']);
N('pa_maria','María Gómez y Martínez',1,1856,'','Requena',['Un año en 1857.'],['padron57a']);
CASA('gomez',{t:'El pastor y la niña de un año',a:'pa_fco2',b:'pa_josefa',s:1,k:[{a:'pa_maria',c:1}]});
N('pa_ramon','Ramón Gómez y Navarro',0,1801,'','Requena',['Cincuenta y seis años en 1857. Los dos apellidos de la madre de Carla.'],['padron57a']);
N('pa_angeles','Ángeles Navarro',1,1822,'','Requena',['Treinta y cinco años en 1857. Se llamaba Ángeles Navarro, como la abuela de Carla ciento veinte años después.'],['padron57a']);
CASA('gomez',{t:'Y dos nombres que suenan',sueltos:1,n:[{a:'pa_ramon'},{a:'pa_angeles'}]});
arma();
G.caps.push({h:'Perfecta, viuda y labradora',p:[
 'Entre las doce mil personas del padrón de Requena de 1857 hay una casa que se lee sola.',
 'Perfecta Martínez Luján, cuarenta años, viuda. El escribiente no le puso «sus labores», como a casi todas las mujeres del libro: le puso «labradora». Llevaba la tierra ella.',
 'Y vivían con ella sus cuatro hijos, apellidados Gómez y Martínez: Gregoria de veinte, Restituto de diecinueve, Juan Antonio de dieciséis y Francisco de siete.',
 'No sabemos si son familia. Pero son exactamente los dos apellidos del abuelo Felipe, en el mismo pueblo, noventa años antes. Y da una idea de cómo se salía adelante allí.'],s:['padron57a']});
}
