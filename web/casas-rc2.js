// Más del Registro Civil de Requena: la casa Cervera-Martínez, con cuatro generaciones,
// y un Gómez casado con una Navarro. Leído a mano sobre el manuscrito.
{
const {SRC,FAM}=globalThis.X,{N,X,CASA,arma}=globalThis.X.casas,G=FAM.gomez;
const RC='https://requena.es/sites/www.requena.es/files/Departamentos/archivo/registrocivil/registros.html';
SRC.rc1837={t:'La casa Cervera-Martínez de Requena, 1837 a 1860',c:'los libros de 1837 a 1860',
 d:'Registro Civil de Requena, libros de nacimientos y matrimonios. Tres asientos de dos libros distintos que encajan entre sí',
 q:'Águeda María Cerbera, nacida el 5 de febrero de 1837, parroquia de El Salvador. Padre, Mariano Cervera; madre, Modesta Martínez',u:RC};
SRC.rcGN={t:'Un Gómez casado con una Navarro, Requena',c:'el libro de matrimonios',
 d:'Registro Civil de Requena, libro de matrimonios, 1855 y 1860',
 q:'Valentín Gómez, hijo de Pedro Gómez y Victoriana Navarro',u:RC};
G.fuentes.push('rc1837','rcGN');

X('c_vicente','Vicente Cervera','El abuelo paterno','Lo nombra la partida de nacimiento de su nieta Balvina, en 1840.',0);
X('c_mart','¿…? Martínez','Su mujer','La partida la nombra, pero su nombre se lee mal.',1);
N('c_agustin','Agustín Martínez',0,1785,'','Requena',['Abuelo materno de las niñas. Lo nombran las dos partidas, la de 1837 y la de 1840, igual las dos veces.'],['rc1837']);
N('c_angela','Ángela Salinas',1,1790,'','Requena',['Su mujer. Que las dos partidas, con tres años de diferencia, den los mismos abuelos maternos es lo que permite fiarse de la lectura.'],['rc1837']);
N('c_mariano','Mariano Cervera',0,1808,'','Requena',['Hijo de Vicente. Casado con Modesta Martínez: un Cervera y una Martínez, en Requena, antes de 1837.'],['rc1837']);
N('c_modesta','Modesta Martínez',1,1812,'','Requena',['Hija de Agustín y Ángela.'],['rc1837']);
N('c_agueda','Águeda María Cerbera',1,1837,'','Requena',['Nació el 5 de febrero de 1837, en la parroquia de El Salvador. El libro apunta hasta la hora.'],['rc1837']);
N('c_balvina','Balvina Francisca Cervera',1,1840,'','Requena',['Nació el 31 de marzo de 1840, en la misma parroquia que su hermana.'],['rc1837']);
N('c_marianoh','Mariano Cervera, el hijo',0,1833,'','Requena',['Se casó el 17 de noviembre de 1860, con veintisiete años, con Cecilia López. Su partida de boda dice «padres: Mariano y Modesta Martínez», y así es como sabemos que era hermano de Águeda y de Balvina.'],['rc1837']);
CASA('gomez',{t:'Los Cervera Martínez de Requena, cuatro generaciones',a:'c_mariano',b:'c_modesta',s:1,
 k:[{a:'c_agueda',c:1},{a:'c_balvina',c:1},{a:'c_marianoh',c:1}],
 n:[{a:'c_vicente'},{a:'c_mart'},{a:'c_agustin'},{a:'c_angela'}]});

N('g_pedro','Pedro Gómez',0,1800,'','Requena',['Casado con Victoriana Navarro. Gómez y Navarro: los dos apellidos de la madre de Carla, juntos en Requena más de un siglo antes.'],['rcGN']);
N('g_victoriana','Victoriana Navarro',1,1805,'','Requena',['Su mujer.'],['rcGN']);
N('g_valentin','Valentín Gómez',0,1830,'','Requena',['Se casó en 1855, y también con una Navarro.'],['rcGN']);
N('g_salvador','Salvador Gómez',0,1833,'','Requena',['Se casó en 1860, y también con una Navarro. Los dos hermanos, con mujeres del mismo apellido: así de cerradas eran las familias de un pueblo.'],['rcGN']);
CASA('gomez',{t:'Un Gómez y una Navarro, hacia 1825',a:'g_pedro',b:'g_victoriana',s:1,k:[{a:'g_valentin',c:1},{a:'g_salvador',c:1}]});
arma();

G.caps.push({h:'Los dos apellidos, ya juntos, hace dos siglos',p:[
 'Se ha leído entero el libro de matrimonios de Requena, los treinta y cuatro años que van de 1837 a 1870, página a página.',
 'Y aparecen las dos parejas de apellidos que importan. Un Cervera casado con una Martínez, Mariano y Modesta, con sus tres hijos y los cuatro abuelos de los niños. Y un Gómez casado con una Navarro, Pedro y Victoriana, cuyos dos hijos se casaron a su vez con dos mujeres Navarro.',
 'Gómez con Navarro, en Requena, hacia 1825. Los mismos dos apellidos que, ciento treinta años después, llevarían los abuelos de Carla.',
 'Y un resultado que vale tanto como los hallazgos: en esos treinta y cuatro años de bodas no hay ni un solo Cangas, ni un solo Arús, ni un solo Castillo. Esas ramas no estaban en Requena.'],s:['rc1837','rcGN']});
}
