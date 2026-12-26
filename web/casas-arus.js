// Los Arús que hemos encontrado en documentos. Ninguno probado como pariente.
{
const {SRC,FAM}=globalThis.X,{N,CASA,arma}=globalThis.X.casas,A=FAM.arus;
SRC.gaceta33={t:'Ramón Arús Net, en Valencia, 1933',c:'la Gaceta de 1933',d:'Gaceta de Madrid, nº 106 de 1933, páginas 423-424',
 q:'Vocal obrero del Jurado Mixto de la Industria Hotelera de Valencia',u:'https://www.boe.es/datos/pdfs/BOE//1933/106/A00423-00424.pdf'};
SRC.cornella58={t:'Propietarios de Cornellà de Llobregat, 1958',c:'una lista de 1958',d:'Boletín Oficial del Estado, nº 100 de 1958',q:'26 D. Juan Arus Borrás',u:'https://www.boe.es/datos/pdfs/BOE//1958/100/B03630-03633.pdf'};
SRC.arusfont={t:'Los Arús Font, notario y médico',c:'la Gaceta del siglo XIX',d:'Gaceta de Madrid, 1878 y 1886',q:'Jaime Arús y Font, Notario de Vilassar de Mar',u:'https://www.boe.es/buscar/gazeta.php'};
SRC.castellar={t:'El poeta Joan Arús i Colomer',c:'la enciclopedia catalana',d:'Gran Enciclopèdia Catalana',q:'Joan Arús i Colomer. Poeta i assagista. Castellar del Vallès, 1-1-1891',u:'https://www.enciclopedia.cat/gran-enciclopedia-catalana/joan-arus-i-colomer'};
A.fuentes.push('gaceta33','cornella58','arusfont','castellar');
A.tcasas='Los Arús que hemos encontrado';A.ecasas='Entre 1851 y 1958';A.icasas='Todos los Arús';

N('a_ramon','Ramón Arús Net',0,1913,'hostelería','Valencia',['Es el único Arús que hemos encontrado viviendo en Valencia. En 1933 era vocal obrero del Jurado Mixto de la Industria Hotelera de Valencia, o sea que representaba a los camareros.','Si la familia bajó de Cataluña a Valencia, alguien como él tuvo que hacerlo. No sabemos si era pariente, pero es el puente más parecido que hay.'],['gaceta33']);
N('a_juan','Juan Arús Borrás',0,1915,'propietario','Cornellà de Llobregat',['Tenía tierra de labor en Cornellà en 1958. El Alcover-Moll ya citaba Cornellà entre los pueblos del apellido hace casi un siglo.'],['cornella58']);
N('a_jaime','Jaime Arús y Font',0,1850,'notario','Vilassar de Mar',['Lo nombraron notario de Vilassar de Mar en 1878.'],['arusfont']);
N('a_francisco','Francisco Arús Font',0,1860,'médico','Barcelona',['Se licenció en Medicina por la Universidad de Barcelona en 1886. Por los apellidos y la edad, muy probablemente hermano del notario.'],['arusfont']);
N('a_vicenc','Vicenç Arús i Rovira',0,1862,'','Castellar del Vallès',['Era el padre del poeta. Se casó con Maria Colomer i Umbert.'],['castellar']);
N('a_maria','Maria Colomer i Umbert',1,1865,'','Castellar del Vallès',['La madre del poeta.'],['castellar']);
N('a_joan','Joan Arús i Colomer',0,1891,'poeta','Castellar del Vallès',['Nació el 1 de enero de 1891 en Castellar del Vallès y murió allí mismo en 1982. Fue poeta y llegó a dirigir el Diari de Sabadell.','No consta parentesco con la familia, pero es el Arús mejor documentado de todos, y prueba que el apellido llevaba generaciones en el Vallès.'],['castellar']);
N('a_miguel','Miguel Arús Galobardes',0,1915,'','Santa Coloma de Gramenet',['Mozo del reemplazo de 1936, así que nació hacia 1915: la misma generación que los padres del abuelo Francisco.'],['cornella58']);
N('a_isidoro','Isidoro Arús Jube',0,1884,'maestro','provincia de Barcelona',['Maestro de escuela. Se jubiló en 1948.'],['cornella58']);
CASA('arus',{t:'La casa de Castellar del Vallès',a:'a_vicenc',b:'a_maria',s:1,k:[{a:'a_joan',c:1}]});
CASA('arus',{t:'Los hermanos Arús Font',sueltos:0,n:[{a:'a_jaime'},{a:'a_francisco'}]});
CASA('arus',{t:'Y uno en Valencia',sueltos:1,n:[{a:'a_ramon'},{a:'a_juan'},{a:'a_miguel'},{a:'a_isidoro'}]});
arma();
A.caps.push({h:'Un Arús en Valencia, en 1933',p:['Hemos buscado el apellido Arús en todo lo que publicó el Estado desde 1661 hasta 1959, documento a documento. Aparece unas veinte veces, y casi siempre en la provincia de Barcelona.','Solo una vez en Valencia: en 1933, Ramón Arús Net era vocal obrero del Jurado Mixto de la Industria Hotelera de Valencia. Representaba a los camareros.','No sabemos si era pariente. Pero si la familia bajó de Cataluña a Valencia, alguien tuvo que hacer ese viaje, y este es el único que hemos podido ver haciéndolo.'],s:['gaceta33']});
}
