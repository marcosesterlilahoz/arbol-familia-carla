// Lo más importante de toda la búsqueda: Felipe y Dionisio, nombrados juntos en Requena.
{
const {SRC,P,FAM}=globalThis.X,G=FAM.gomez;
const V='https://fondosdigitales.dival.es/pandora/viewer.vm?';
SRC.bop1992={t:'Felipe y Dionisio Gómez Martínez, nombrados juntos en Requena',c:'un documento del Ayuntamiento de Requena',
 d:'Boletín Oficial de la Provincia de Valencia, 3 de septiembre de 1992, página 4. El Ayuntamiento de Requena describe los lindes de un tramo del camino de los Molinos',
 q:'José Gómez Asensio i Dionisio i Felipe Gómez Martínez',u:V+'id=0000005070&view=general&lang=es&page=4'};
SRC.bop1959={t:'Un Dionisio Gómez Martínez en una aldea de Requena, 1959',c:'un anuncio de 1959',
 d:'Boletín Oficial de la Provincia de Valencia, 20 de noviembre de 1959, página 3',
 q:'propietario, Dionisio Gómez Martínez. Domicilio y población: Batadejos, Requena',u:V+'id=0000037279&view=general&lang=es&page=3'};
G.fuentes.push('bop1992','bop1959');

G.caps.unshift({h:'Felipe y Dionisio, juntos, en Requena',p:[
 'De todo lo que hemos buscado, esto es lo que más cerca está de una prueba.',
 'En 1992 el Ayuntamiento de Requena publicó en el Boletín de la provincia la descripción de un tramo del camino de los Molinos, con los nombres de los vecinos cuyas tierras lindaban con él. Dice, literalmente: «José Gómez Asensio i Dionisio i Felipe Gómez Martínez».',
 'Felipe y Dionisio Gómez Martínez. Los dos nombres que dio la familia, los dos hermanos, con sus dos apellidos, juntos, en Requena.',
 'Y hay más: en 1959, otro anuncio del Boletín sitúa a un Dionisio Gómez Martínez en Batadejos, que es una de las aldeas del término de Requena.',
 'No es un papel que diga «este es el abuelo de Carla». Pero que los dos hermanos aparezcan con sus dos apellidos en el mismo pueblo que señalaba la familia deja poco margen a la casualidad.'],s:['bop1992','bop1959']});

// los abuelos maternos: ya no es solo lo que cuenta la familia
for(const k of ['abuelo2','dionisio']){
 P[k].cer='prob';
 P[k].p=['Su nombre y el de su hermano aparecen juntos en un documento del Ayuntamiento de Requena. Es lo que sitúa a esta rama de la familia en ese pueblo.'];
 P[k].s=['familia','bop1992'];
}
G.preg.unshift('¿Tenían Felipe y Dionisio tierras en el camino de los Molinos de Requena? ¿Y alguien recuerda la aldea de Batadejos?');
}
