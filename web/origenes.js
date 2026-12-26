// De dónde venimos: los ocho apellidos, lo raros que son y hacia dónde apuntan.
{
const {SRC,P,FAM}=globalThis.X,A=FAM.arus,G=FAM.gomez;
SRC.idescat={t:'Los apellidos de Cataluña, comarca a comarca',c:'el Idescat',d:'Institut d’Estadística de Catalunya, 2025',q:'Arús. Primer cognom: 206 persones. Vallès Occidental: 79',u:'https://www.idescat.cat/cognoms/?geo=3&id=82765&lang=es'};
SRC.dcvb={t:'El diccionario Alcover-Moll',c:'el Alcover-Moll',d:'Diccionari català-valencià-balear, Institut d’Estudis Catalans',q:'Etim.: probablement del cognom llatí o bàrbar Arusius… o del cognom llatí Aurusius',u:'https://dcvb.iec.cat/results.asp?Word=arus'};
SRC.fogaje={t:'El recuento de casas de Aragón de 1495',c:'el recuento de 1495',d:'52.710 casas de 1.414 pueblos, transcritas',q:'Ningún Arús en todo el reino',u:'https://sobrecullidas.com/'};
SRC.ineNac={t:'Dónde nació cada apellido, pueblo a pueblo',c:'el INE, por pueblos',d:'Instituto Nacional de Estadística, censo de 1 de enero de 2025',q:'Cangas. Arroyo de San Serván (Badajoz): 58 nacidos con el apellido de primero y 47 de segundo',u:'https://www.ine.es/apellidos/'};
SRC.rae={t:'La palabra «canga» en el diccionario',c:'el diccionario',d:'Real Academia Española y Real Academia Galega',q:'canga. Del celta *cambĭca «madera curva», derivado de *cambos «curvo»',u:'https://dle.rae.es/canga'};
for(const F of [A,G])F.fuentes.push('idescat','dcvb','ineNac');A.fuentes.push('fogaje');G.fuentes.push('rae');

// n nombre · m una línea en cursiva · cifra cuántos lo llevan · t el texto
// mapa [[sitio, cuántos]] dibuja las barras · s de dónde sale · u el enlace
const AP=(n,m,cifra,t,mapa,s,u)=>({n,m,cifra,t,mapa,s,u});
const RARO=' Es tan raro que, cuando aparezca uno en un papel antiguo, será casi seguro de la familia.';
const COMUN=' Coincidir en él no significa nada: hace falta además el pueblo, la casa o la edad.';

A.origen={
 p:['Ocho apellidos llegan hasta Carla y Pablo. Dos de ellos son rarísimos y valen su peso en oro; los otros seis los lleva media España.','Esto no dice quiénes fueron los antepasados. Dice dónde hay que ponerse a buscarlos, que ya es mucho.'],
 ap:[
  AP('Arús','Del nombre latino Arusius',255,'El apellido más raro de la casa. En toda España solo 255 personas lo llevan de primero, y 207 de ellas nacieron en la provincia de Barcelona. En Valencia, cinco. Donde más pesa es en el Vallès Occidental: Castellar, Sant Quirze, Barberà, Sabadell, Terrassa. El Alcover-Moll, que es el diccionario serio del catalán, ya lo situaba allí hace casi un siglo, y dice que viene de un nombre de persona latino, Arusius. No es un pueblo ni un oficio: es el nombre de alguien lejanísimo que se quedó pegado a la familia.'+RARO,
   [['Vallès Occidental',79],['Barcelonès',41],['Baix Llobregat',26],['Maresme',18],['Vallès Oriental',14],['Resto de España',49]],'El Idescat y el Alcover-Moll','https://www.idescat.cat/cognoms/?geo=3&id=82765&lang=es'),
  AP('Rodríguez','«Hijo de Rodrigo»',939214,'El segundo apellido más frecuente de España. Se formó a la vez en cientos de sitios, cada vez que el hijo de un Rodrigo necesitaba un apellido. Hay Rodríguez en las cincuenta y dos provincias.'+COMUN,null,'El INE','https://www.ine.es/apellidos/'),
  AP('Castillo','Del castillo del pueblo',94139,'Muy corriente, y por una razón bonita: en España hay castillos por todas partes, y en cada uno hubo gente a la que llamaron «los del castillo». Nació muchas veces, en sitios que no tienen nada que ver entre sí.'+COMUN,null,'El INE','https://www.ine.es/apellidos/'),
  AP('Cervera','De alguno de los pueblos llamados Cervera',13477,'Viene de un nombre de lugar: hay una Cervera en Lleida, otra en Valencia y varias más, y todas tienen que ver con los ciervos. Pesa sobre todo en el este, y Valencia es la provincia con más Cervera de España: 4.949 personas, el 37% de todas. Eso encaja con lo que cuenta la familia.',
   [['Valencia',4949],['Castellón',1200],['Granada',1100],['Barcelona',900]],'El INE','https://www.ine.es/apellidos/')],
 mig:[]};

G.origen={
 p:[...A.origen.p],
 ap:[
  AP('Cangas','De los pueblos que se llaman Cangas',430,'El apellido raro de esta rama. Viene de un sitio: hay tres pueblos llamados Cangas, dos en Asturias y uno en la ría de Vigo, y los tres están en una curva del río o donde se juntan dos. La palabra «canga» es el yugo de madera curvada con que se unce la pareja de vacas, y viene del celta cambĭca, «madera curva».'+RARO,
   [['Badajoz',90],['Asturias',75],['Madrid',44],['Bizkaia',37],['Barcelona',25],['Pontevedra',17]],'El INE y el diccionario','https://www.ine.es/apellidos/widget?apellido=CANGAS'),
  AP('Navarro','«El que vino de Navarra»',176842,'Hay unos cuatrocientos Navarro por cada Cangas. En Requena es el doble de frecuente que en el resto de la provincia. Nació cuando alguien llegaba de Navarra a un sitio donde eso llamaba la atención, y el mote se le quedó a la familia. Es especialmente valenciano, murciano y aragonés.'+COMUN,null,'El INE','https://www.ine.es/apellidos/'),
  AP('Gómez','«Hijo de Gome»',496272,'Medio millón de personas lo llevan. Gome era un nombre de persona medieval que hoy ya no usa nadie, pero que sobrevive en el apellido.'+COMUN,null,'El INE','https://www.ine.es/apellidos/'),
  AP('Martínez','«Hijo de Martín»',832396,'El tercero más frecuente de España, y el más corriente de los ocho. San Martín era un santo popularísimo, así que hubo Martines por todas partes y, detrás, Martínez.'+COMUN,null,'El INE','https://www.ine.es/apellidos/')],
 mig:[]};

const MIG=[
 ['Siglo XIII','Antes no había apellidos','La gente se llamaba por el padre, por el oficio o por el pueblo, y cambiaba de una generación a la siguiente: Juan el hijo de Pedro, Juan el herrero, Juan el de Cuenca.','https://www.ine.es/apellidos/'],
 ['1495','Ni un Arús en Aragón','En el recuento de casas del reino de Aragón aparecen 52.710 familias de 1.414 pueblos. No hay ni un Arús. El apellido es catalán, no aragonés: eso ya es saber algo.','https://sobrecullidas.com/'],
 ['1563','La Iglesia manda apuntar','El Concilio de Trento obliga a cada parroquia a llevar libros de bautizados, casados y difuntos. De ahí sale casi todo lo que hoy puede encontrarse de antes de 1870.','https://www.mjusticia.gob.es/'],
 ['1870','Nace el Registro Civil','Desde entonces los nacimientos, las bodas y las muertes se apuntan también en el ayuntamiento. Y en cada partida quedan los nombres de los padres y, muchas veces, de los cuatro abuelos.','https://www.boe.es/buscar/act.php?id=BOE-A-2011-12628'],
 ['Hoy','Dos apellidos, una suerte','En casi toda Europa el apellido de las mujeres se pierde en una generación. Aquí no: cada persona lleva el del padre y el de la madre. Por eso un árbol español se puede remontar el doble que un árbol inglés.','https://www.ine.es/apellidos/']];
A.origen.mig=MIG;G.origen.mig=MIG;

A.caps.push({h:'El apellido Arús lleva a Barcelona',p:['De los ocho apellidos, Arús es el que más puede contar, porque casi no hay. De las 255 personas que lo llevan en España, 207 nacieron en la provincia de Barcelona. En Valencia, cinco.','Dentro de Barcelona, donde más pesa es en el Vallès Occidental. En Sant Quirze hay hasta una masía que se llama Ca n’Arús, aunque lleva ese nombre solo desde 1876.','La familia cree que son de Requena y de Benaguasil. Las dos cosas pueden ser verdad: que el apellido naciera en el Vallès y que un Arús bajara a Valencia en algún momento. Saber cuándo y por qué sería una historia preciosa.'],s:['idescat','dcvb']});
A.caps.push({h:'Dos Arús que no son de la familia',p:['Si buscáis «Arús» en internet saldrán dos personas. Rossend Arús, de Barcelona, que al morir en 1891 dejó su dinero para abrir una biblioteca pública: sigue abierta, con su nombre, en el paseo de Sant Joan.','Y el poeta Joan Arús, de Castellar del Vallès, que vivió de 1891 a 1982.','No consta parentesco con ninguno. Pero confirman que en el Vallès había Arús desde hace mucho.'],s:['idescat']});
G.caps.push({h:'El pueblo de los Cangas está donde nadie lo esperaba',p:['Cangas suena a Asturias, y de allí viene el nombre. Pero el pueblo de España donde más gente nace con ese apellido no está en el norte: está en Extremadura.','Es Arroyo de San Serván, al lado de Mérida. Allí nacieron 58 personas con Cangas de primer apellido y 47 de segundo. En un pueblo de unos cuatro mil vecinos eso es, más o menos, uno de cada treinta y seis: diez veces más que en cualquier otro sitio de España.','Nadie ha escrito todavía por qué. Puede ser una sola familia del norte asentada allí hace siglos, o los caminos de la trashumancia, que durante siglos bajaron pastores de Asturias y de León a invernar justo en esa comarca. Es una pista, no una prueba. Pero si algún día aparece un Cangas en los papeles de la familia, Arroyo de San Serván es el primer sitio donde mirar.'],s:['ineNac','rae']});
}
