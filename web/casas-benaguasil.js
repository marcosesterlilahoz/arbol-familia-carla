// Los Cervera de Benaguasil que hemos encontrado en documentos.
{
const {SRC,FAM}=globalThis.X,{N,CASA,arma}=globalThis.X.casas,A=FAM.arus;
SRC.mapa1905={t:'El plano de Benaguasil de 1905, con el nombre de cada casa del campo',c:'el plano de 1905',img:null,
 d:'Instituto Geográfico y Estadístico, 1:25.000. Universitat de València, CC BY-NC 3.0',
 q:'Casilla 22, de Vicente Cervera · Casilla 23, de Miguel Cervera · Casilla 24, de Bautista Cervera',u:'https://roderic.uv.es/uv_ma_i17968902'};
SRC.gaceta97={t:'Los concejales de Benaguasil, 1896',c:'la Gaceta de 1897',d:'Gaceta de Madrid, nº 6 de 6 de enero de 1897, página 91',
 q:'Suspender de los cargos de Concejales […] D. Miguel Cervera Durá',u:'https://www.boe.es/datos/pdfs/BOE//1897/006/A00090-00091.pdf'};
SRC.gaceta05={t:'El alcalde de Benaguasil, 1905',c:'la Gaceta de 1905',d:'Gaceta de Madrid, nº 301 de 28 de octubre de 1905, página 350',
 q:'Juan Bautista Cervera Arrué, Alcalde constitucional de Benaguasil',u:'https://www.boe.es/datos/pdfs/BOE//1905/301/A00350-00350.pdf'};
A.fuentes.push('mapa1905','gaceta97','gaceta05');

N('c_miguel','Miguel Cervera Durá',0,1860,'concejal de Benaguasil','',['En noviembre de 1896 lo suspendieron del cargo de concejal junto con otros seis del Ayuntamiento. Era un pulso político de los de entonces, y por eso quedó escrito en la Gaceta de Madrid.'],['gaceta97']);
N('c_juanb','Juan Bautista Cervera Arrué',0,1865,'alcalde de Benaguasil','',['Fue alcalde constitucional de Benaguasil. El 24 de octubre de 1905 firmó tres edictos que salieron en la Gaceta de Madrid.','Si la abuela Concepción era de Benaguasil, este hombre pudo ser tío abuelo suyo, o nada. Pero mandaba en el pueblo de sus apellidos.'],['gaceta05']);
N('c_vicenteC','Vicente Cervera',0,1860,'labrador','Casilla 22, en el campo',['El plano del término de 1905 numeró las cuarenta y tres casas del campo y apuntó el apellido del dueño de cada una. La 22 era suya.'],['mapa1905']);
N('c_miguelC','Miguel Cervera',0,1860,'labrador','Casilla 23, en el campo',['La casilla de al lado, la 23. Tres Cervera seguidos en el mapa: 22, 23 y 24. O eran hermanos, o padre e hijos.'],['mapa1905']);
N('c_bautistaC','Bautista Cervera',0,1860,'labrador','Casilla 24, en el campo',['La 24. Entre los tres tenían tres de las cuarenta y tres casas del campo de Benaguasil.'],['mapa1905']);
CASA('arus',{t:'Los Cervera del campo, en el plano de 1905',sueltos:0,n:[{a:'c_vicenteC'},{a:'c_miguelC'},{a:'c_bautistaC'}]});
CASA('arus',{t:'Y dos que mandaron en el pueblo',sueltos:1,n:[{a:'c_miguel'},{a:'c_juanb'}]});
arma();
A.caps.push({h:'Tres casillas seguidas en el mapa',p:[
 'En 1905 el Instituto Geográfico levantó el plano del término de Benaguasil y, en un cuadro al margen, numeró las cuarenta y tres casas que había repartidas por el campo, con el apellido del dueño de cada una.',
 'Tres van seguidas y son Cervera: la 22 de Vicente, la 23 de Miguel y la 24 de Bautista. Casas pegadas y mismo apellido: o eran hermanos, o un padre y sus hijos.',
 'No sabemos si la abuela Concepción venía de esa casa. Pero es lo más cerca que hemos estado de ver, sobre un mapa, dónde dormía gente que se apellidaba como ella.'],img:'mapa1905',pie:'El plano del término de Benaguasil, 1905. Instituto Geográfico y Estadístico, Universitat de València, CC BY-NC 3.0.',s:['mapa1905']});
}
