// El padrón de Requena de 1857, leído a ojo página a página.
{
const {SRC,FAM,P}=globalThis.X,{N,CASA,arma}=globalThis.X.casas,G=FAM.gomez;
const PD='https://fondosdigitales.dival.es/pandora/viewer.vm?id=69584&view=censos&lang=es';
SRC.padron57b={t:'El padrón de Requena de 1857, casa por casa',c:'el padrón de 1857',
 d:'Diputació de València. 352 páginas manuscritas, sin transcribir. Se han leído 167 y revisado una a una las 5.958 personas que contienen',
 q:'Pedro Gómez y Calomarde, 60 años · Victoriana Navarro y González, 55 · Juliana y Salvador Gómez y Navarro',u:PD};
G.fuentes.push('padron57b');
// La casa que ya teníamos, ahora con apellidos enteros y edades
if(P.g_pedro){P.g_pedro.n='Pedro Gómez y Calomarde';P.g_pedro.y='En 1857 tenía 60 años';
 P.g_pedro.p=['El padrón de Requena de 1857 lo encuentra con sesenta años, su mujer con cincuenta y cinco y dos hijos en casa.','Que el libro de matrimonios y el padrón, dos papeles distintos, den la misma pareja es lo que permite fiarse.','Y otra vez el apellido Calomarde, que ya salía en la boda de 1841 junto a otro Gómez.'];
 P.g_pedro.s=['rcGN','padron57b'];}
if(P.g_victoriana){P.g_victoriana.n='Victoriana Navarro y González';P.g_victoriana.y='En 1857 tenía 55 años';P.g_victoriana.s=['rcGN','padron57b'];}
N('pd_juliana','Juliana Gómez y Navarro',1,1836,'','Requena',['Veintiún años en 1857, viviendo con sus padres.'],['padron57b']);
if(P.g_salvador)P.g_salvador.s=['rcGN','padron57b'];
if(P.g_valentin)P.g_valentin.s=['rcGN','padron57b'];
N('pd_jose','José Gómez y Navarro',0,1791,'tejedor','Requena',['Sesenta y seis años en 1857, tejedor. El oficio que más se repite en todo el padrón.'],['padron57b']);
N('pd_agustin','Agustín Gómez y Martínez',0,1837,'pastor','Requena',['Veinte años en 1857, pastor. Es uno de los doce vecinos de Requena que ese año llevaban los dos apellidos del abuelo Felipe.'],['padron57b']);
N('pd_tomasa','Tomasa Gómez y Martínez',1,1824,'','Requena',['Treinta y tres años en 1857. Su hijo, de siete, se llamaba Dionisio.','El hermano del abuelo Felipe también se llama Dionisio. En los pueblos los nombres se heredaban.'],['padron57b']);
N('pd_dionisio','Dionisio Garcés y Gómez',0,1850,'','Requena',['Siete años en 1857. Hijo de Tomasa.'],['padron57b']);
N('pd_hilaria','Hilaria, Mariano, Petra y Dolores Gómez y Martínez',1,1840,'','Requena',['Cuatro hermanos con los dos apellidos del abuelo, en la misma casa.'],['padron57b']);
CASA('gomez',{t:'Los Gómez y Martínez de Requena, 1857',sueltos:0,n:[{a:'pd_agustin'},{a:'pd_tomasa'},{a:'pd_hilaria'}]});

N('pd_antonio','Antonio Cervera y Royo',0,1810,'cortador','Requena',['Cuarenta y siete años en 1857, cortador de carne. Tenía dos hijas, Antonia y Luisa.','Él y sus dos hermanas probables, María Antonia y Salvadora, son la casa Cervera más clara de Requena.'],['padron57b']);
N('pd_mantonia','María Antonia Cervera y Royo',1,1824,'','Requena',['Casada con Vicente Cervera y Mauricio, tablajero, y con siete hijos.'],['padron57b']);
N('pd_salvadora','Salvadora Cervera y Royo',1,1837,'','Requena',[''],['padron57b']);
CASA('gomez',{t:'Los Cervera y Royo',sueltos:0,n:[{a:'pd_antonio'},{a:'pd_mantonia'},{a:'pd_salvadora'}]});
N('pd_juancast','Juan Gómez y Castillo',0,1833,'carpintero','Requena',['Veinticuatro años en 1857, carpintero. Es de los poquísimos Castillo que hay en todo el padrón: solo cinco en casi seis mil personas.'],['padron57b']);
CASA('gomez',{t:'Otros vecinos de 1857',sueltos:1,n:[{a:'pd_jose'},{a:'pd_juliana'},{a:'pd_dionisio'},{a:'pd_juancast'}]});
arma();
G.caps.push({h:'Doce mil veintinueve personas, una noche de mayo',p:[
 'El padrón de Requena de 1857 son trescientas cincuenta y dos páginas escritas a mano, sin transcribir. Se han leído ciento sesenta y siete, revisando una a una casi seis mil personas.',
 'Lo cierra una frase que dice cuánta gente durmió en el pueblo la noche del 21 de mayo de 1857: doce mil veintinueve personas, en dos mil ochocientas noventa y tres casas. El oficio que más se repite en todo el libro es «tejedor».',
 'De esas seis mil personas, ciento ochenta y ocho se apellidaban Martínez, ciento cincuenta y dos Navarro y noventa y dos Gómez. Doce llevaban juntos Gómez y Martínez, los dos apellidos del abuelo Felipe. Y aparece la casa de Pedro Gómez y Calomarde con Victoriana Navarro y González, la misma que ya habíamos encontrado en el libro de bodas.',
 'Y dos ausencias que dicen mucho: en esas seis mil personas no hay ni un solo Cangas y ni un solo Arús. Lo que sí hay es Arís, con i, que es otro apellido distinto: se ve el punto sobre la letra al ampliar la página. No lo hemos confundido.'],s:['padron57b']});
}
