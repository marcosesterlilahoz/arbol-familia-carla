// Ángeles Cangas, maestra en las aldeas de Requena. Lo más cerca que hemos estado
// de una bisabuela con nombre y apellidos.
{
const {SRC,FAM,P}=globalThis.X,{N,CASA,arma}=globalThis.X.casas,G=FAM.gomez;
SRC.maestra34={t:'Ángeles Cangas, destinada a dos aldeas de Requena en 1934',c:'el nombramiento de 1934',
 d:'Gaceta de Madrid, número 273 de 1934, páginas 2844 a 2851. Lista de destinos de maestros nacionales',
 q:'La de doña Ángeles Cangas y F. Larrinúa […] se la nombra para Rebollar y Villar, Requena',
 u:'https://www.boe.es/datos/pdfs/BOE//1934/273/A02844-02851.pdf'};
SRC.censo36={t:'Ángeles Cangas en el censo de Requena de 1936',c:'el censo de 1936',
 d:'Boletín Oficial de la Provincia de Valencia, 5 de febrero de 1936, página 14, bajo el epígrafe de Requena',
 q:'Cangas',u:'https://fondosdigitales.dival.es/pandora/viewer.vm?id=7669&view=general&lang=es&page=14'};
G.fuentes.push('maestra34','censo36');
N('ca_angeles','Ángeles Cangas Fernández-Larrinaga',1,1906,'maestra nacional','el Rebollar y el Villar, aldeas de Requena',
 ['Nació en Valencia el 12 de agosto de 1906. Era maestra.',
  'En septiembre de 1934 la destinaron a dos aldeas de Requena, el Rebollar y el Villar, porque había pedido volver a su provincia. Y en febrero de 1936 figura en el censo electoral de Requena.',
  'La abuela de Carla se llama Ángeles Navarro Cangas. Una mujer llamada Ángeles Cangas, viviendo en Requena en los años treinta, cuando solo hay cuatrocientas treinta personas con ese apellido en toda España, es lo más cerca que hemos estado de encontrar a una bisabuela.',
  'No está probado. Pero si lo fuera, la bisabuela de Carla era la maestra del pueblo.'],['maestra34','censo36']);
P.ca_angeles.cer='hip';P.ca_angeles.cl='Podría ser la bisabuela. Sin probar';P.ca_angeles.abu=1;
N('ca_nunila','Nunila Cangas Larrinúa',1,1893,'maestra','Sagunto y Dos Aguas',['Probablemente su hermana. Nació en Vizcaya el 28 de marzo de 1893 y también fue maestra, en Sagunto y en Dos Aguas.','Que las dos nacieran lejos, una en Vizcaya y otra en Valencia, encaja con una familia que se movía: los Cangas del norte.'],['maestra34']);
N('ca_juan','Juan Cangas Larrinúa',0,1895,'','Valencia',['Otro probable hermano, en Valencia en 1929.'],['maestra34']);
CASA('gomez',{t:'Los Cangas, la pista más fuerte',sueltos:0,n:[{a:'ca_angeles'},{a:'ca_nunila'},{a:'ca_juan'}]});
arma();
G.caps.splice(3,0,{h:'La maestra que se llamaba como la abuela',p:[
 'El apellido Cangas es rarísimo: lo llevan cuatrocientas treinta personas en toda España, y casi ninguna en Valencia. Por eso, cada vez que aparece uno, merece la pena mirarlo de cerca.',
 'Y ha aparecido. En septiembre de 1934, la Gaceta de Madrid publica los destinos de los maestros nacionales, y dice: «La de doña Ángeles Cangas y F. Larrinúa… se la nombra para Rebollar y Villar, Requena». Dos aldeas del término. Había nacido en Valencia el 12 de agosto de 1906, y en febrero de 1936 está en el censo electoral de Requena.',
 'La abuela de Carla se llama Ángeles Navarro Cangas. Su madre, por fuerza, era una Cangas. Y aquí hay una Ángeles Cangas, con la edad justa, viviendo en el pueblo justo, con un apellido que casi no existe.',
 'Tenía además dos hermanos probables, Nunila y Juan, con el mismo segundo apellido: Larrinúa. Nunila nació en Vizcaya y también era maestra. Eso encaja con lo que ya sabíamos del apellido, que es del norte.',
 'No lo podemos probar. Pero si alguien en la familia recuerda que una bisabuela era maestra, o que los Cangas venían del País Vasco, esto deja de ser una casualidad.'],s:['maestra34','censo36']});
G.preg.unshift('¿Era maestra la madre de la abuela Ángeles? ¿Y se llamaba Ángeles también? ¿Suena en casa el apellido Larrinúa, o que los Cangas vinieran del norte?');
}
