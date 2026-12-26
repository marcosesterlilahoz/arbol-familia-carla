// Los Arús de la prensa catalana. Setenta y ocho personas, y la casa más antigua.
{
const {SRC,FAM}=globalThis.X,{N,X,CASA,arma}=globalThis.X.casas,A=FAM.arus;
SRC.trencadis={t:'Los Arús en los periódicos de Terrassa',c:'la prensa de Terrassa',
 d:'Trencadís, el archivo digital de la Diputació de Barcelona. Los periódicos publicaban cada semana el registro civil del pueblo, con la edad y la calle',
 q:'Antonia Arús Lluís, 93 años, calle Quemada 4',u:'https://trencadis.diba.cat/'};
SRC.alcira38={t:'Un Arús de Barcelona, vecino de Alcira, en 1938',c:'el Boletín de 1938',
 d:'Boletín Oficial de la Provincia de Valencia, 16 de abril de 1938',q:'Ramón Arús Net, camarero, natural de Barcelona, vecino de Alcira',u:'https://fondosdigitales.dival.es/pandora/'};
A.fuentes.push('trencadis','alcira38');

N('t_antonia','Antonia Arús Lluís',1,1819,'','Terrassa, calle Quemada, 4',['Es la Arús más antigua que hemos podido documentar con fecha. Murió en Terrassa en 1912, con noventa y tres años, así que había nacido hacia 1819, cuando aún reinaba Fernando VII.','Vivía en la calle Quemada, número 4. En la misma casa murió, dos años después, Juan Feiner Arús, de sesenta y ocho.'],['trencadis']);
N('t_juan','Juan Feiner Arús',0,1846,'','Terrassa, calle Quemada, 4',['Murió en 1914, a los sesenta y ocho años, en la misma casa que Antonia. Llevaba Arús de segundo apellido: su madre era una Arús.'],['trencadis']);
CASA('arus',{t:'La casa más antigua: Terrassa, calle Quemada',sueltos:1,n:[{a:'t_antonia'},{a:'t_juan'}]});

N('t_pele','Pelegrín Arús Alàs',0,1878,'','Terrassa',['Se casó en 1904 con Francisca Saura Ortí. La familia vivía en la calle Rutlla, 7, y después en Baix Plaça, 29.'],['trencadis']);
N('t_fran','Francisca Saura Ortí',1,1880,'','Terrassa',['Se casó con Pelegrín en 1904.'],['trencadis']);
CASA('arus',{t:'Una boda en Terrassa, 1904',a:'t_pele',b:'t_fran',s:1});
N('t_ramonf','Ramón Arús Fontanet',0,1860,'fabricante de tejidos','Sabadell',['Fundó con un socio la casa Durán y Arús, fabricantes de tejidos de lana de Sabadell. La empresa seguía existiendo en 1946 como «Sucesores de Durán y Arús».'],['trencadis']);
N('t_pedro','Pedro Arús Trías',0,1890,'','Sabadell',['Hijo de Ramón.'],['trencadis']);
N('t_arturo','Arturo Arús Trías',0,1893,'','Sabadell',['Hijo de Ramón.'],['trencadis']);
X('t_trias','¿…? Trías','La mujer de Ramón','Lo sabemos por el segundo apellido de sus hijos.',1);
CASA('arus',{t:'Los de la fábrica de Sabadell',a:'t_ramonf',b:'t_trias',k:[{a:'t_pedro'},{a:'t_arturo'}]});
arma();

// Ramón Arús Net: ahora sabemos de dónde era
{const P=globalThis.X.P;if(P.a_ramon){P.a_ramon.p=[
 'Es el Arús que hemos encontrado más al sur, y ahora sabemos de dónde venía. Un documento de 1938 lo dice entero: «Ramón Arús Net, camarero, natural de Barcelona, vecino de Alcira».',
 'Nacido en Barcelona y viviendo en Alcira, en la provincia de Valencia. En 1933 había sido vocal obrero del Jurado Mixto de la Hostelería de Valencia, representando a los camareros.',
 'No sabemos si era pariente. Pero demuestra que lo que esta familia necesita que ocurriera, un Arús catalán bajando a Valencia, ocurría de verdad.'];
 P.a_ramon.s=['gaceta33','alcira38'];P.a_ramon.mote='camarero, de Barcelona a Alcira';}}

A.caps.push({h:'La Arús más antigua con fecha: 1819',p:[
 'Los periódicos de Terrassa publicaban cada semana el registro civil del pueblo: quién había nacido, quién se había casado y quién había muerto, con la edad y la calle. Es una mina, y están digitalizados.',
 'Ahí aparece Antonia Arús Lluís, muerta en 1912 con noventa y tres años. Había nacido hacia 1819, reinando Fernando VII. Vivía en la calle Quemada, número 4, y dos años después murió en la misma casa Juan Feiner Arús, de sesenta y ocho.',
 'Es la Arús más antigua de la que tenemos una fecha. Si la familia de Carla viene de alguna casa de Terrassa, esta es la primera puerta a la que llamar.'],s:['trencadis']});
}
