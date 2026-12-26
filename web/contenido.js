// Lo que no es el árbol: historia, año a año, de dónde venimos, álbum, así se vivía y preguntas.
// Esto se irá llenando según aparezcan datos. Hoy casi todo son preguntas, porque la investigación empieza aquí.
{
const {SRC,P,FAM}=globalThis.X,A=FAM.arus,G=FAM.gomez;

// ---------- LO QUE HAY QUE PREGUNTAR EN CASA
// Es la sección más importante de las dos páginas: sin estos datos no se puede seguir.
const PREG=[
 '¿De qué pueblo era cada uno de los cuatro abuelos? Es lo primero y lo más importante: con el pueblo se puede buscar en los archivos; sin él, casi nada.',
 '¿Cómo se llamaban los padres de cada abuelo? Es decir, los ocho bisabuelos, con sus dos apellidos si se saben.',
 '¿En qué año nació cada abuelo, aunque sea aproximado? ¿Y dónde se casaron?',
 '¿Alguien guarda el libro de familia? Ahí vienen los nombres de los padres y las fechas exactas.',
 '¿Hay partidas de nacimiento, de bautismo o de matrimonio en algún cajón? ¿Algún carné antiguo, una cartilla militar, una libreta de ahorros?',
 '¿Se recuerda a qué se dedicaban? ¿Campo, oficio, tienda, fábrica?',
 '¿La familia se movió de pueblo en algún momento? ¿Cuándo y por qué?',
 '¿Hay motes de casa, de esos que en los pueblos valen más que el apellido?',
 '¿Quién guarda las fotos antiguas? Aunque estén sueltas y sin nombres detrás.',
 '¿Hay alguien mayor a quien se pueda preguntar esta misma semana? Es la fuente más valiosa y la que más corre prisa.'];
A.preg=[...PREG];G.preg=[...PREG];
A.preg.splice(1,0,'El apellido Arús es rarísimo: solo 255 personas lo llevan de primero en toda España. ¿Se ha contado alguna vez de dónde venía?');
G.preg.splice(1,0,'El apellido Cangas también es raro, unas 430 personas. Es asturiano y gallego de origen. ¿Se sabe cómo llegó a la familia?');

// ---------- LA HISTORIA, DE MOMENTO EN BLANCO
const cap=(h,p,s)=>({h,p,s:s||[]});
A.caps=[
 cap('Lo que sabemos hoy',['Esta página empieza por el final: Carla y Pablo, sus padres y sus cuatro abuelos. Todo eso lo ha contado la familia y es seguro.','De ahí para atrás, el árbol se abre en ocho bisabuelos de los que sabemos que existieron, porque sus apellidos llegaron hasta aquí, pero todavía no sabemos ni sus nombres ni de qué pueblo eran.','Eso es lo que hay que averiguar, y se empieza preguntando en casa.'],['familia']),
 cap('Por qué llevamos dos apellidos',['En España cada persona lleva el primer apellido de su padre y el primero de su madre. Eso tiene una ventaja enorme para buscar: el apellido de una mujer no se pierde al casarse, como pasa en otros países.','Por eso, aunque no sepamos sus nombres, sabemos seguro que el padre de Francisco se apellidaba Arús y su madre Rodríguez. Cada nombre del árbol es, en realidad, una pregunta con respuesta posible.'],['familia']),
 cap('Un apellido que es una pista',['Arús lo llevan unas 255 personas en toda España como primer apellido. Es tan raro que, cuando aparezca uno en un papel antiguo, será casi seguro de la familia.','Cangas, el de la otra rama, lo llevan unas 430. También es una buena pista.','Los otros seis (Castillo, Cervera, Gómez, Martínez, Navarro y Rodríguez) son de los más corrientes de España: con ellos, un nombre suelto no demuestra nada.'],['ine'])];
G.caps=A.caps.map(c=>({...c}));
}
