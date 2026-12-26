// El censo electoral de 1883 de Utiel y su comarca: 2.384 electores leídos uno a uno.
{
const {SRC,FAM}=globalThis.X,{N,CASA,arma}=globalThis.X.casas,G=FAM.gomez;
SRC.utiel1883={t:'El censo electoral de 1883 de Utiel',c:'el censo de 1883',
 d:'Diputació de València. 64 páginas, 1.488 electores con su calle y su contribución',
 q:'904 Lorenzo Gómez Martínez, calle Doncellas',u:'https://fondosdigitales.dival.es/pandora/viewer.vm?id=76318&view=censos&lang=es'};
G.fuentes.push('utiel1883');
N('u_lorenzo','Lorenzo Gómez Martínez',0,1858,'','Utiel, calle Doncellas',['En los 1.488 electores de Utiel de 1883 hay 129 Martínez y 39 Gómez. Pero con los dos apellidos juntos, Gómez Martínez, solo hay uno: él.','Vivía en la calle Doncellas. Utiel está a doce kilómetros de Requena.'],['utiel1883']);
N('u_simeon','Simeón Navarro Rodríguez',0,1829,'','Marines',['Tres hermanos Navarro Rodríguez en Marines, con sus edades en el censo: Simeón de 54 años, Vicente de 46 y Francisco de 42.'],['utiel1883']);
N('u_vicente','Vicente Navarro Rodríguez',0,1837,'','Marines',[''],['utiel1883']);
N('u_francisco','Francisco Navarro Rodríguez',0,1841,'','Marines',[''],['utiel1883']);
N('u_victorio','Victorio Cervera Estevan',0,1813,'','Villar del Arzobispo',['Setenta años en 1883 y el que más contribución pagaba de los Cervera del pueblo: 305 pesetas. Villar del Arzobispo es el pueblo donde más Cervera hay de toda la comarca, veinticinco de cuatrocientos veintisiete electores.'],['utiel1883']);
N('u_joaquin','Joaquín Cervera Martínez',0,1833,'','Villar del Arzobispo',['Tres hermanos Cervera Martínez, de 50, 49 y 51 años.'],['utiel1883']);
N('u_manuelC','Manuel Cervera Martínez',0,1834,'','Villar del Arzobispo',[''],['utiel1883']);
N('u_ramonC','Ramón Cervera Martínez',0,1832,'','Villar del Arzobispo',[''],['utiel1883']);
CASA('gomez',{t:'Los hermanos Navarro Rodríguez de Marines',sueltos:0,n:[{a:'u_simeon'},{a:'u_vicente'},{a:'u_francisco'}]});
CASA('gomez',{t:'Los Cervera de Villar del Arzobispo',sueltos:0,n:[{a:'u_joaquin'},{a:'u_manuelC'},{a:'u_ramonC'}]});
CASA('gomez',{t:'Y en Utiel, un solo Gómez Martínez',sueltos:1,n:[{a:'u_lorenzo'},{a:'u_victorio'}]});
arma();
G.caps.push({h:'Dos mil trescientos vecinos, leídos uno a uno',p:[
 'En 1883 se imprimieron los censos electorales de la provincia, pueblo por pueblo, con el número de cada elector, sus dos apellidos, su calle y lo que pagaba de contribución. Hemos leído los de Utiel, Villar del Arzobispo, Casinos, Marines y Olocau: dos mil trescientos ochenta y cuatro hombres.',
 'En Utiel hay 129 Martínez, 72 Navarro y 39 Gómez. Pero con los dos apellidos juntos, Gómez Martínez, hay uno solo en todo el pueblo: Lorenzo, de la calle Doncellas.',
 'Y una cosa que no esperábamos: ni un solo Arús y ni un solo Cangas entre los dos mil trescientos. Esos dos apellidos no eran de aquí.'],s:['utiel1883']});
}
