// Los anuarios del comercio: quién era quién en cada pueblo, año por año.
{
const {SRC,FAM}=globalThis.X,{N,CASA,arma}=globalThis.X.casas,A=FAM.arus,G=FAM.gomez;
SRC.anuario={t:'Los anuarios del comercio, de 1903 a 1911',c:'los anuarios del comercio',
 d:'Anuario del comercio de Bailly-Baillière y Anuario-Riera. Listaban, pueblo por pueblo, a los comerciantes, los propietarios y las autoridades, con nombre y dos apellidos. Digitalizados por la Universitat de Barcelona',
 q:'Bonifacio Gómez Navarro, cosechero de vinos, Requena',u:'https://bipadi.ub.edu/digital/collection/anuariocomerc/id/7176/rec/1'};
SRC.anuarioBen={t:'Los mayores propietarios de Benaguasil, 1904 y 1908',c:'los propietarios de Benaguasil',
 d:'Anuario-Riera. La lista de los dieciséis mayores propietarios del pueblo, igual en 1904 y en 1908',
 q:'Alcalde: D. Juan Bautista Cervera Arrué',u:'https://bipadi.ub.edu/digital/collection/anuarioriera/id/21206/rec/1'};
A.fuentes.push('anuarioBen');G.fuentes.push('anuario');

N('an_bonifacio','Bonifacio Gómez Navarro',0,1865,'cosechero de vinos','Requena',['Sale en los anuarios de 1903, 1910 y 1911 como cosechero de vinos de Requena: o sea, tenía viña y hacía vino.','Gómez Navarro. Los dos apellidos de la madre de Carla, juntos, en Requena, hace ciento veinte años.','Y se llamaba Bonifacio, como el Bonifacio Gómez que se casó allí en 1841. En los pueblos los nombres volvían de abuelo a nieto, así que bien podría ser de la misma casa.'],['anuario']);
N('an_justiniano','Justiniano Navarro Cárcel',0,1860,'','Requena',['En 1910 era uno de los siete mayores contribuyentes de Requena.'],['anuario']);
N('an_mariano','Mariano Gómez',0,1855,'propietario','Requena',['Entre los mayores propietarios de Requena en 1904, 1905 y 1908.'],['anuario']);
N('an_modesto','Modesto Gómez',0,1858,'propietario','Requena',[''],['anuario']);
CASA('gomez',{t:'En los anuarios de Requena',sueltos:1,n:[{a:'an_bonifacio'},{a:'an_justiniano'},{a:'an_mariano'},{a:'an_modesto'}]});

N('an_jbca','Juan Bautista Cervera Arrué',0,1860,'alcalde de Benaguasil','Benaguasil',['Fue alcalde de Benaguasil en 1905 y seguía siéndolo en 1908. Lo dicen los anuarios del comercio, que traían las autoridades de cada pueblo.','De los dieciséis mayores propietarios de Benaguasil, cuatro eran Cervera. Era una de las familias que mandaban en el pueblo.'],['anuarioBen']);
CASA('arus',{t:'El alcalde Cervera',sueltos:1,n:[{a:'an_jbca'}]});
arma();

G.caps.push({h:'Los anuarios, o quién era quién en cada pueblo',p:[
 'Entre finales del XIX y la guerra se publicaban unos tomos enormes que listaban, pueblo por pueblo, a todo el que tenía un negocio o unas tierras: el alcalde, el médico, el herrero, los cosecheros de vino. Con nombre y dos apellidos. Hemos leído los de 1903 a 1911.',
 'En Requena aparece Bonifacio Gómez Navarro, cosechero de vinos, tres años seguidos. Gómez Navarro: los dos apellidos de la madre de Carla.',
 'Y aparece también Justiniano Navarro Cárcel, uno de los siete mayores contribuyentes del pueblo en 1910, y los propietarios Mariano y Modesto Gómez.',
 'Ninguno está probado como pariente. Pero esto es lo que había en Requena cuando los bisabuelos de Carla eran niños.'],s:['anuario']});
A.caps.push({h:'Cuatro de los dieciséis mayores propietarios eran Cervera',p:[
 'Los anuarios del comercio traían también, de cada pueblo, la lista de sus mayores propietarios. La de Benaguasil es la misma en 1904 y en 1908, y de sus dieciséis nombres, cuatro son Cervera.',
 'Y el alcalde del pueblo en 1905 y 1908 se llamaba Juan Bautista Cervera Arrué.',
 'No sabemos si la abuela Concepción venía de esa casa o de otra de las muchas Cervera del pueblo. Pero el apellido no era allí un apellido cualquiera.'],s:['anuarioBen']});
}
