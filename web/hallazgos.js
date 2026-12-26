// Lo que han encontrado las búsquedas. Nada de esto está confirmado por la familia.
{
const {SRC,P,FAM}=globalThis.X,A=FAM.arus;
SRC.terrassa57={t:'«Luis Arús Rodríguez», en un periódico de Terrassa, 1957',c:'un periódico de 1957',d:'Tarrasa Información, 13 de junio de 1957, página 3. Arxiu de la Diputació de Barcelona',q:'Luis Arús Rodríguez',u:'https://trencadis.diba.cat/dem/catalog/details/91408'};
SRC.ineMun={t:'En qué pueblos nacieron los Arús',c:'el INE, pueblo a pueblo',d:'Instituto Nacional de Estadística, censo de 1 de enero de 2025',q:'Molins de Rei 12 · Cerdanyola del Vallès 13 · Ripollet 11 · Rubí 10',u:'https://www.ine.es/apellidos/'};
A.fuentes.push('terrassa57','ineMun');

P.luisA={n:'Luis Arús Rodríguez',rel:'¿Un cuarto hermano?',cer:'hip',y:'Sale en 1957',
 d:[['Dónde','Terrassa, Barcelona'],['Cuándo','13 de junio de 1957'],['Trabajo','Textil, por la lista en que aparece']],
 p:['Es la única persona en toda la prensa catalana digitalizada que lleva los dos apellidos juntos, Arús Rodríguez. Sale en una lista sindical de un periódico de Terrassa, en 1957.','Por los apellidos y por la época podría ser un cuarto hermano de Francisco, Aurelio y Ana María. O podría no tener nada que ver: no hay ni un papel que los una.','Si la familia recuerda un tío Luis, esto deja de ser una casualidad y pasa a ser el hilo del que tirar.'],
 fem:0,s:['terrassa57'],r:[['¿Hermanos?','abuelo1'],['¿Hermanos?','aurelio'],['¿Hermanos?','anaMaria']]};
for(const k of ['abuelo1','aurelio','anaMaria'])P[k].r.push(['¿Hermanos?','luisA']);

A.origen.ap[0].mapa=[['Cerdanyola del Vallès',13],['Molins de Rei',12],['Ripollet',11],['Rubí',10],['Martorell',6],['Sabadell',28]];
A.origen.ap[0].t=A.origen.ap[0].t.replace('Donde más pesa es en el Vallès Occidental: Castellar, Sant Quirze, Barberà, Sabadell, Terrassa.','Mirando pueblo a pueblo, donde más pesa en proporción es en Molins de Rei, Ripollet, Cerdanyola del Vallès y Rubí: pueblos medianos del cinturón de Barcelona. En Sabadell hay más Arús en número, pero son muchos más vecinos.');
A.origen.ap[0].s='El INE y el Alcover-Moll';A.origen.ap[0].u='https://www.ine.es/apellidos/';

A.caps.push({h:'Un Luis Arús Rodríguez, en 1957',p:['Hemos buscado los dos apellidos juntos, Arús Rodríguez, en toda la prensa catalana que está digitalizada. Sale una sola vez.','Es un Luis Arús Rodríguez, en el periódico Tarrasa Información del 13 de junio de 1957, en una lista del sindicato textil.','No sabemos si es de la familia. Pero el apellido es tan raro y la época cuadra tan bien que, si alguien en casa recuerda un tío Luis, aquí hay un hilo del que tirar.'],s:['terrassa57']});
A.preg.push('¿Hubo un cuarto hermano del abuelo Francisco, que se llamara Luis? ¿Alguien de la familia vivió o trabajó en Terrassa?');
}
{
const {SRC,P,FAM}=globalThis.X,A=FAM.arus;
SRC.ineBen={t:'Los Cervera y los Castillo de Benaguasil',c:'el INE, pueblo a pueblo',d:'Instituto Nacional de Estadística, censo de 1 de enero de 2025. Los 266 pueblos de la provincia de Valencia, comparados',q:'Benaguasil: Cervera 207 personas (24,91 por mil) · Castillo 136 (16,37 por mil)',u:'https://www.ine.es/apellidos/'};
A.fuentes.push('ineBen');
A.album.push({f:'benaguasil',t:'Benaguasil, desde la Pobla de Vallbona',c:'El pueblo al atardecer. No es una foto antigua, pero es el sitio donde todo apunta que vivieron los Castillo y los Cervera.',y:'2016',a:'Enrique Íñiguez Rodríguez (Qoan), CC BY-SA 3.0',u:'https://commons.wikimedia.org/wiki/File:Benaguasil._Vista_des_de_la_Pobla_de_Vallbona.jpg',k:'Los pueblos'});
A.caps.unshift({h:'Benaguasil: la pista que sí encaja',p:['La familia cree que son de Requena y de Benaguasil. Hemos mirado los 266 pueblos de la provincia de Valencia, uno a uno, a ver dónde pesan más los apellidos Castillo y Cervera a la vez. Y sale Benaguasil el primero, de calle.','Allí nacieron 207 personas con el apellido Cervera: en proporción, noventa y una veces más que en la media de España. Y 136 con Castillo, ocho veces y media más de lo normal. En ningún otro pueblo de la provincia coinciden así los dos.','Así que la abuela Concepción Castillo Cervera casi con seguridad era de Benaguasil, o de allí venía su familia. Es lo más sólido que ha salido en toda la búsqueda, y vino de una frase dicha de memoria.','Requena, en cambio, no destaca para estos dos apellidos. Si la familia también es de Requena, será por la otra rama: los Gómez o los Navarro.'],img:'benaguasil',pie:'Benaguasil al atardecer, visto desde la Pobla de Vallbona. Foto de Enrique Íñiguez Rodríguez, CC BY-SA 3.0.',s:['ineBen']});
A.origen.ap[3].mapa=[['Benaguasil',207],['Vilamarxant',158],['Llíria',43],['Requena',59]];
A.origen.ap[3].t+=' Y dentro de Valencia hay un pueblo que destaca sobre todos: Benaguasil.';
A.origen.ap[3].s='El INE, pueblo a pueblo';
A.preg.unshift('La abuela Concepción, ¿era de Benaguasil? Todo apunta a que sí: es el pueblo de España donde más pesan sus dos apellidos juntos.');
}
