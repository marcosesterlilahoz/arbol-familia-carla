// La rama de la madre apunta a Requena. Sale del BOE, que es público, pero aquí no se
// escriben ni nombres completos ni datos de fincas de personas que pueden estar vivas:
// el enlace lleva al original para quien quiera comprobarlo.
{
const {SRC,P,FAM}=globalThis.X,G=FAM.gomez;
SRC.boeReq={t:'Dos apellidos de la familia, en tierras de Requena',c:'dos expedientes del BOE',
 d:'Boletín Oficial del Estado. Expedientes de una línea eléctrica que cruza el término de Requena, con la relación de fincas afectadas (2023 y 2024)',
 q:'Gómez Martinez, Dionisio (Herederos de) — en el mismo listado que vecinos de Requena · Navarro Cangas — viña de secano, término de Requena',
 u:'https://www.boe.es/diario_boe/txt.php?id=BOE-B-2023-9287'};
SRC.ineReq={t:'Los apellidos de Requena',c:'el INE, en Requena',d:'Instituto Nacional de Estadística, censo de 2024, por municipio de nacimiento',
 q:'Requena: Martínez 986 (46,8 por mil) · Gómez 438 (20,8) · Navarro 389 (18,5)',u:'https://www.ine.es/apellidos/'};
G.fuentes.push('boeReq','ineReq');

G.caps.unshift({h:'Requena, y esta vez con papeles',p:[
 'La familia habla de Requena. Para la rama de la madre, los papeles le dan la razón.',
 'El Estado publica, cuando se hace una obra, la lista de las fincas que atraviesa. En dos de esas listas, de 2023 y 2024, hay tierras en el término de Requena a nombre de los herederos de un Dionisio Gómez Martínez y de una persona apellidada Navarro Cangas. No ponemos aquí ni los nombres completos ni dónde está cada finca, porque puede tratarse de gente viva; quien quiera comprobarlo tiene el enlace.',
 'Lo que importa es esto: Dionisio es justo el nombre del hermano del abuelo Felipe. Y Navarro Cangas es un apellido rarísimo, de los pocos que hay en toda España.',
 'Que los dos pares de apellidos de los abuelos maternos caigan en el mismo pueblo es mucha casualidad. No es una prueba, porque ningún papel los une con la familia, pero es el hilo más gordo que tenemos.',
 'Requena es además tierra de estos apellidos: Martínez, Gómez y Navarro son allí más del doble de frecuentes que en el resto de la provincia.'],s:['boeReq','ineReq']});
G.preg.unshift('¿Los abuelos Felipe y Ángeles eran de Requena? ¿Hay o hubo tierras o una viña de la familia por allí?');
G.origen.ap[1].mapa=[['En Requena',18.5],['Provincia de Valencia',8.3],['Media de España',3.6]];
G.origen.ap[1].t=G.origen.ap[1].t.replace('En Requena es el doble de frecuente que en el resto de la provincia.','En Requena es más del doble de frecuente que en el resto de la provincia: 18,5 de cada mil nacidos allí, frente a 3,6 en el conjunto de España.');
}
