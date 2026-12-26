// La rama de la madre apunta a Requena. Sale del BOE, que es público, pero los nombres
// de personas que pueden estar vivas no se escriben aquí: el enlace lleva al original.
{
const {SRC,P,FAM}=globalThis.X,G=FAM.gomez;
SRC.boeReq={t:'Tierras en Requena a nombre de un Gómez Martínez y de una Navarro Cangas',c:'dos anuncios del BOE',d:'Boletín Oficial del Estado, 2023 y 2024. Anuncios de fincas en el término de Requena',q:'Gómez Martínez, Dionisio (Herederos de) — polígono 35, Requena · Navarro Cangas — viña de secano, polígono 57, Requena',u:'https://www.boe.es/diario_boe/txt.php?id=BOE-B-2024-39399'};
SRC.ineReq={t:'Los apellidos de Requena',c:'el INE, en Requena',d:'Instituto Nacional de Estadística, censo de 2024',q:'Requena: Martínez 986 (46,8 por mil) · Gómez 438 (20,8) · Navarro 389 (18,5)',u:'https://www.ine.es/apellidos/'};
G.fuentes.push('boeReq','ineReq');

G.caps.unshift({h:'Requena, y esta vez con papeles',p:['La familia habla de Requena. Para la rama de la madre, los papeles le dan la razón.','En el Boletín Oficial del Estado hay anuncios de fincas en el término de Requena. En uno aparecen los herederos de un Dionisio Gómez Martínez, con tierras en el polígono 35. En otro, una Navarro Cangas, con una viña de secano en el polígono 57.','Dionisio es justo el nombre del hermano del abuelo Felipe. Y Navarro Cangas es un apellido rarísimo: de hecho, es el único «Navarro Cangas» que aparece en todo el BOE.','Que los dos pares de apellidos de los abuelos maternos caigan en el mismo pueblo es demasiada casualidad. No es una prueba todavía, porque ningún papel los une con la familia, pero es el hilo más gordo que tenemos.','Requena es además tierra de estos apellidos: Martínez, Gómez y Navarro son allí el doble de frecuentes que en el resto de la provincia.'],s:['boeReq','ineReq']});
G.preg.unshift('¿Los abuelos Felipe y Ángeles eran de Requena? ¿Hay o hubo tierras o una viña de la familia por allí?');
G.origen.ap[1].mapa=[['Requena',389],['Albacete','mucho'],['Valencia','mucho']];
}
{
const {SRC,FAM}=globalThis.X,G=FAM.gomez;
SRC.maestra={t:'Una maestra apellidada Cangas, en Valencia',c:'el escalafón de maestros',d:'Gaceta de Madrid, 18 de octubre de 1932, y BOE de 1945',q:'Doña María Ángeles Cangas Fernández-Larrínaga, Valencia',u:'https://www.boe.es/datos/pdfs/BOE//1945/224/A01101-01102.pdf'};
G.fuentes.push('maestra');
G.caps[0].p.push('Hay otro hilo suelto. En las listas de maestros nacionales aparece, ya en 1932 y otra vez en 1945, una María Ángeles Cangas destinada en la provincia de Valencia. Es la única mujer con ese apellido en aquellos años, y se llama igual que la abuela. No sabemos si tiene algo que ver, pero el apellido es tan raro que conviene no perderla de vista.');
G.caps[0].s.push('maestra');
G.preg.splice(1,0,'¿Hubo alguna maestra en la familia de la abuela Ángeles? En las listas de maestros de Valencia de 1932 y 1945 sale una María Ángeles Cangas.');
}
