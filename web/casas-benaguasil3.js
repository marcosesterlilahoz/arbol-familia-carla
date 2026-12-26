// Benaguasil, 1882: 763 electores, de los que 102 son Castillo o Cervera.
{
const {SRC,FAM}=globalThis.X,{N,X,CASA,arma}=globalThis.X.casas,A=FAM.arus;
const V='https://fondosdigitales.dival.es/pandora/viewer.vm?';
SRC.ben1882={t:'Los 763 electores de Benaguasil de 1882',c:'la lista de 1882',
 d:'Boletín Oficial de la Provincia de Valencia, 1882. Leída sobre la imagen original, a 400 puntos por pulgada',
 q:'18 Antonio Rodríguez Cervera · 502 Pascual Arrué Castillo',u:V+'id=0000007004&page=7&view=general&lang=es'};
SRC.ben1926={t:'Una Concepción Castillo en Benaguasil, 1926',c:'la quinta de 1926',
 d:'Boletín Oficial de la Provincia de Valencia, 1926. Las listas de mozos daban el nombre de los padres de cada uno',
 q:'hijo de Jerónimo Aparici y de Concepción Castillo',u:V+'id=23012&view=general&lang=es'};
A.fuentes.push('ben1882','ben1926');

N('bc_anselmo','Anselmo Cervera Calaforra',0,1850,'','Benaguasil',['Los cuatro hermanos Cervera Calaforra salen en la lista de 1882.'],['ben1882']);
N('bc_juan','Juan Cervera Calaforra',0,1852,'','Benaguasil',[''],['ben1882']);
N('bc_manuel','Manuel Cervera Calaforra',0,1854,'','Benaguasil',[''],['ben1882']);
N('bc_victo','Victoriano Cervera Calaforra',0,1856,'','Benaguasil',[''],['ben1882']);
X('bc_cala','¿…? Calaforra','La madre de los Cervera Calaforra','Lo sabemos por el segundo apellido de sus hijos.',1);
X('bc_pcerv','¿…? Cervera','Su padre','Lo sabemos por el primer apellido de sus hijos.',0);
CASA('arus',{t:'Los Cervera Calaforra, 1882',a:'bc_pcerv',b:'bc_cala',k:[{a:'bc_anselmo'},{a:'bc_juan'},{a:'bc_manuel'},{a:'bc_victo'}]});
N('bc_estan','Estanislao Castillo Calaforra',0,1850,'','Benaguasil',['Castillo Calaforra y Cervera Calaforra, en el mismo pueblo y en la misma lista. Las tres familias se cruzaban.'],['ben1882']);
N('bc_seve','Severino Castillo Calaforra',0,1853,'','Benaguasil',[''],['ben1882']);
CASA('arus',{t:'Y los Castillo Calaforra',sueltos:0,n:[{a:'bc_estan'},{a:'bc_seve'}]});
N('bc_conce','Concepción Castillo',1,1880,'','Benaguasil',['En 1926, una lista de mozos de Benaguasil nombra a los padres de cada uno. De uno dice: «hijo de Jerónimo Aparici y de Concepción Castillo».','Se llamaba igual que la abuela de Carla, que nació medio siglo después y en el mismo pueblo. Los nombres volvían, de abuela a nieta.'],['ben1926']);
CASA('arus',{t:'Otra Concepción Castillo, en 1926',sueltos:1,n:[{a:'bc_conce'}]});
arma();
A.caps.push({h:'Ciento dos de setecientos sesenta y tres',p:[
 'La lista de electores de Benaguasil de 1882 trae setecientos sesenta y tres hombres, uno debajo de otro, con su número. Se ha leído entera, sobre la imagen original.',
 'De esos setecientos sesenta y tres, ciento dos se apellidan Castillo o Cervera: sesenta y ocho Cervera y treinta y cuatro Castillo. Uno de cada siete hombres del pueblo.',
 'Eso es lo que quieren decir los números fríos de antes. En Benaguasil, estos dos apellidos no eran uno más: eran el pueblo.'],s:['ben1882']});
}
