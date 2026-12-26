// El libro de nacimientos de Requena: la casa Gómez-Navarro, cuatro generaciones.
{
const {SRC,FAM,P}=globalThis.X,{N,CASA,arma}=globalThis.X.casas,G=FAM.gomez;
const RC='https://requena.es/sites/www.requena.es/files/Departamentos/archivo/registrocivil/registros.html';
SRC.rcNac={t:'El libro de nacimientos de Requena, 1837-1870',c:'el libro de nacimientos',
 d:'Registro Civil de Requena. No son partidas en prosa, sino una tabla de ocho columnas: el niño, el día y la hora, la parroquia, el padre, la madre con sus apellidos, y los abuelos de los dos lados. Tres generaciones en cada renglón',
 q:'Salvadora Gómez, hija de Pedro Gómez y Victorina Navarro; abuelos paternos Nicolás Gómez y Josefa Calomarde',u:RC};
G.fuentes.push('rcNac');
N('gn_nicolas','Nicolás Gómez',0,1775,'','Requena',['Los mismos abuelos se repiten en cuatro partidas distintas, con años de diferencia. Eso es lo que permite fiarse de la lectura de un manuscrito.'],['rcNac']);
N('gn_josefa','Josefa Calomarde',1,1780,'','Requena',['Su mujer. El apellido Calomarde vuelve a aparecer, con otro Gómez, en la boda de 1841: Tomás Gómez estaba casado con Joaquina Calomarde. Podrían ser hermanas, o la misma casa.'],['rcNac']);
N('gn_salvadora','Salvadora Gómez',1,1837,'','Requena',['Nieta de Nicolás y Josefa.'],['rcNac']);
N('gn_manuela','Manuela Gómez',1,1840,'','Requena',[''],['rcNac']);
N('gn_zacarias','Zacarías Gómez',0,1864,'','Requena',['Bisnieto de Nicolás. Con él, esta casa de Requena cubre cuatro generaciones seguidas, de hacia 1775 a 1864.'],['rcNac']);
N('gn_federico','Federico Gómez',0,1869,'','Requena',['Nacido el 11 de agosto de 1869. Hijo de José Gómez y María Martínez, y nieto de José Gómez y Catalina Molina. Otra pareja Gómez y Martínez en Requena.'],['rcNac']);
CASA('gomez',{t:'Cuatro generaciones de Gómez y Navarro',a:'gn_nicolas',b:'gn_josefa',s:1,
 k:[{a:'g_pedro',c:1,k:[{a:'gn_salvadora',c:1},{a:'gn_manuela',c:1},{a:'gn_zacarias',c:1}]}]});
CASA('gomez',{t:'Y otro Gómez con una Martínez, 1869',sueltos:1,n:[{a:'gn_federico'}]});
arma();
G.caps.push({h:'Cómo era un libro de nacimientos de entonces',p:[
 'El libro de nacimientos de Requena no son partidas escritas en prosa: es una tabla de ocho columnas. El sexo, el nombre del niño, el día y hasta la hora, la parroquia, el padre, la madre con sus dos apellidos, los abuelos paternos y los abuelos maternos.',
 'Tres generaciones en cada renglón, y treinta y tres renglones por plana. Hay cuatrocientas sesenta planas, o sea unas doce mil partidas. Se han leído cincuenta.',
 'Con solo esas cincuenta ya ha salido una casa entera de cuatro generaciones: Nicolás Gómez y Josefa Calomarde, su hijo Pedro casado con Victorina Navarro, sus nietas Salvadora y Manuela, y su bisnieto Zacarías, nacido en 1864.',
 'Imagina lo que hay en las cuatrocientas diez planas que quedan.'],s:['rcNac']});
}
