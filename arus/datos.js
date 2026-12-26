// Contenido de la página: personas, fuentes, historia, tiempo y álbum
const P={
 "pablo": {
  "n": "Pablo",
  "ap": "Arús Gómez",
  "rel": "",
  "cer": "fam",
  "viv": 1,
  "s": [
   "familia"
  ],
  "r": [
   [
    "Padres",
    "javier"
   ],
   [
    "Padres",
    "anaM"
   ],
   [
    "Hermana",
    "carla"
   ]
  ]
 },
 "carla": {
  "n": "Carla",
  "ap": "Arús Gómez",
  "rel": "",
  "cer": "fam",
  "viv": 1,
  "s": [
   "familia"
  ],
  "r": [
   [
    "Padres",
    "javier"
   ],
   [
    "Padres",
    "anaM"
   ],
   [
    "Hermano",
    "pablo"
   ]
  ]
 },
 "anaM": {
  "n": "Ana María",
  "ap": "Gómez Navarro",
  "rel": "La madre de Carla",
  "cer": "fam",
  "viv": 1,
  "s": [
   "familia"
  ],
  "r": [
   [
    "Se casó con",
    "javier"
   ],
   [
    "Hijos",
    "carla"
   ],
   [
    "Hijos",
    "pablo"
   ]
  ]
 },
 "javier": {
  "n": "Francisco Javier",
  "ap": "Arús Castillo",
  "rel": "El padre de Carla",
  "cer": "fam",
  "viv": 1,
  "s": [
   "familia"
  ],
  "r": [
   [
    "Padres",
    "abuelo1"
   ],
   [
    "Padres",
    "abuela1"
   ],
   [
    "Se casó con",
    "anaM"
   ],
   [
    "Hijos",
    "carla"
   ],
   [
    "Hijos",
    "pablo"
   ],
   [
    "Hermanos",
    "monica"
   ],
   [
    "Hermanos",
    "david"
   ]
  ]
 },
 "david": {
  "n": "David",
  "ap": "Arús Castillo",
  "rel": "",
  "cer": "fam",
  "viv": 1,
  "s": [
   "familia"
  ],
  "r": [
   [
    "Padres",
    "abuelo1"
   ],
   [
    "Padres",
    "abuela1"
   ],
   [
    "Hermanos",
    "javier"
   ],
   [
    "Hermanos",
    "monica"
   ]
  ]
 },
 "monica": {
  "n": "Mónica",
  "ap": "Arús Castillo",
  "rel": "",
  "cer": "fam",
  "viv": 1,
  "s": [
   "familia"
  ],
  "r": [
   [
    "Padres",
    "abuelo1"
   ],
   [
    "Padres",
    "abuela1"
   ],
   [
    "Hermanos",
    "javier"
   ],
   [
    "Hermanos",
    "david"
   ]
  ]
 },
 "lina": {
  "n": "Lina",
  "ap": "Castillo Cervera",
  "rel": "",
  "cer": "fam",
  "viv": 1,
  "s": [
   "familia"
  ],
  "r": [
   [
    "Padres",
    "bis3"
   ],
   [
    "Padres",
    "bis4"
   ],
   [
    "Hermana",
    "abuela1"
   ]
  ]
 },
 "abuela1": {
  "n": "Concepción",
  "ap": "Castillo Cervera",
  "rel": "La abuela paterna",
  "cer": "fam",
  "viv": 1,
  "s": [
   "familia"
  ],
  "r": [
   [
    "Padres",
    "bis3"
   ],
   [
    "Padres",
    "bis4"
   ],
   [
    "Se casó con",
    "abuelo1"
   ],
   [
    "Hijos",
    "javier"
   ],
   [
    "Hijos",
    "monica"
   ],
   [
    "Hijos",
    "david"
   ],
   [
    "Hermana",
    "lina"
   ]
  ]
 },
 "abuelo1": {
  "n": "Francisco",
  "ap": "Arús Rodríguez",
  "rel": "El abuelo paterno",
  "cer": "fam",
  "viv": 1,
  "s": [
   "familia"
  ],
  "r": [
   [
    "Padres",
    "bis1"
   ],
   [
    "Padres",
    "bis2"
   ],
   [
    "Se casó con",
    "abuela1"
   ],
   [
    "Hijos",
    "javier"
   ],
   [
    "Hijos",
    "monica"
   ],
   [
    "Hijos",
    "david"
   ],
   [
    "Hermanos",
    "aurelio"
   ],
   [
    "Hermanos",
    "anaMaria"
   ]
  ]
 },
 "anaMaria": {
  "n": "Ana María",
  "ap": "Arús Rodríguez",
  "rel": "",
  "cer": "fam",
  "viv": 1,
  "s": [
   "familia"
  ],
  "r": [
   [
    "Padres",
    "bis1"
   ],
   [
    "Padres",
    "bis2"
   ],
   [
    "Hermanos",
    "abuelo1"
   ],
   [
    "Hermanos",
    "aurelio"
   ]
  ]
 },
 "aurelio": {
  "n": "Aurelio",
  "ap": "Arús Rodríguez",
  "rel": "",
  "cer": "fam",
  "viv": 1,
  "s": [
   "familia"
  ],
  "r": [
   [
    "Padres",
    "bis1"
   ],
   [
    "Padres",
    "bis2"
   ],
   [
    "Hermanos",
    "abuelo1"
   ],
   [
    "Hermanos",
    "anaMaria"
   ]
  ]
 },
 "bis4": {
  "n": "¿…? Cervera",
  "rel": "La madre de Concepción",
  "cer": "prob",
  "mis": 1,
  "cl": "Existió seguro, falta su nombre",
  "y": "",
  "d": [],
  "p": [
   "Lo sabemos por el apellido de sus hijos: Cervera. En España cada persona lleva el primer apellido del padre y el primero de la madre, así que este apellido tuvo que venir de aquí. Falta su nombre, y de qué pueblo era."
  ],
  "s": [],
  "r": [
   [
    "Se casó con",
    "bis3"
   ],
   [
    "Hijos",
    "abuela1"
   ],
   [
    "Hijos",
    "lina"
   ]
  ],
  "fem": 1
 },
 "bis3": {
  "n": "¿…? Castillo",
  "rel": "El padre de Concepción",
  "cer": "prob",
  "mis": 1,
  "cl": "Existió seguro, falta su nombre",
  "y": "",
  "d": [],
  "p": [
   "Lo sabemos por el apellido de sus hijos: Castillo. En España cada persona lleva el primer apellido del padre y el primero de la madre, así que este apellido tuvo que venir de aquí. Falta su nombre, y de qué pueblo era."
  ],
  "s": [],
  "r": [
   [
    "Se casó con",
    "bis4"
   ],
   [
    "Hijos",
    "abuela1"
   ],
   [
    "Hijos",
    "lina"
   ]
  ],
  "fem": 0
 },
 "bis2": {
  "n": "¿…? Rodríguez",
  "rel": "La madre de Francisco",
  "cer": "prob",
  "mis": 1,
  "cl": "Existió seguro, falta su nombre",
  "y": "",
  "d": [],
  "p": [
   "Lo sabemos por el apellido de sus hijos: Rodríguez. En España cada persona lleva el primer apellido del padre y el primero de la madre, así que este apellido tuvo que venir de aquí. Falta su nombre, y de qué pueblo era."
  ],
  "s": [],
  "r": [
   [
    "Se casó con",
    "bis1"
   ],
   [
    "Hijos",
    "abuelo1"
   ],
   [
    "Hijos",
    "aurelio"
   ],
   [
    "Hijos",
    "anaMaria"
   ]
  ],
  "fem": 1
 },
 "bis1": {
  "n": "¿…? Arús",
  "rel": "El padre de Francisco",
  "cer": "prob",
  "mis": 1,
  "cl": "Existió seguro, falta su nombre",
  "y": "",
  "d": [],
  "p": [
   "Lo sabemos por el apellido de sus hijos: Arús. En España cada persona lleva el primer apellido del padre y el primero de la madre, así que este apellido tuvo que venir de aquí. Falta su nombre, y de qué pueblo era."
  ],
  "s": [],
  "r": [
   [
    "Se casó con",
    "bis2"
   ],
   [
    "Hijos",
    "abuelo1"
   ],
   [
    "Hijos",
    "aurelio"
   ],
   [
    "Hijos",
    "anaMaria"
   ]
  ],
  "fem": 0
 }
};
const SRC={
 "familia": {
  "t": "Lo que ha contado la familia",
  "c": "la familia",
  "d": "Contado en diciembre de 2026",
  "q": "",
  "u": ""
 },
 "ine": {
  "t": "Los apellidos en España, según el INE",
  "c": "el INE",
  "d": "Instituto Nacional de Estadística, estadística de apellidos",
  "q": "",
  "u": "https://www.ine.es/apellidos/"
 },
 "idescat": {
  "t": "Los apellidos de Cataluña, comarca a comarca",
  "c": "el Idescat",
  "d": "Institut d’Estadística de Catalunya, 2025",
  "q": "Arús. Primer cognom: 206 persones. Vallès Occidental: 79",
  "u": "https://www.idescat.cat/cognoms/?geo=3&id=82765&lang=es"
 },
 "dcvb": {
  "t": "El diccionario Alcover-Moll",
  "c": "el Alcover-Moll",
  "d": "Diccionari català-valencià-balear, Institut d’Estudis Catalans",
  "q": "Etim.: probablement del cognom llatí o bàrbar Arusius… o del cognom llatí Aurusius",
  "u": "https://dcvb.iec.cat/results.asp?Word=arus"
 },
 "ineNac": {
  "t": "Dónde nació cada apellido, pueblo a pueblo",
  "c": "el INE, por pueblos",
  "d": "Instituto Nacional de Estadística, censo de 1 de enero de 2025",
  "q": "Cangas. Arroyo de San Serván (Badajoz): 58 nacidos con el apellido de primero",
  "u": "https://www.ine.es/apellidos/"
 },
 "fogaje": {
  "t": "El recuento de casas de Aragón de 1495",
  "c": "el recuento de 1495",
  "d": "52.710 casas de 1.414 pueblos, transcritas",
  "q": "Ningún Arús en todo el reino",
  "u": "https://sobrecullidas.com/"
 }
};
const F={
 "clase": "b",
 "titulo": "El árbol",
 "lead": "Toca a cualquiera para abrir su ficha. Desde ella se salta a sus parientes.",
 "caps": [
  {
   "h": "Lo que sabemos hoy",
   "p": [
    "Esta página empieza por el final: Carla y Pablo, sus padres y sus cuatro abuelos. Todo eso lo ha contado la familia y es seguro.",
    "De ahí para atrás, el árbol se abre en ocho bisabuelos de los que sabemos que existieron, porque sus apellidos llegaron hasta aquí, pero todavía no sabemos ni sus nombres ni de qué pueblo eran.",
    "Eso es lo que hay que averiguar, y se empieza preguntando en casa."
   ],
   "s": [
    "familia"
   ]
  },
  {
   "h": "Por qué llevamos dos apellidos",
   "p": [
    "En España cada persona lleva el primer apellido de su padre y el primero de su madre. Eso tiene una ventaja enorme para buscar: el apellido de una mujer no se pierde al casarse, como pasa en otros países.",
    "Por eso, aunque no sepamos sus nombres, sabemos seguro que el padre de Francisco se apellidaba Arús y su madre Rodríguez. Cada nombre del árbol es, en realidad, una pregunta con respuesta posible."
   ],
   "s": [
    "familia"
   ]
  },
  {
   "h": "Un apellido que es una pista",
   "p": [
    "Arús lo llevan unas 255 personas en toda España como primer apellido. Es tan raro que, cuando aparezca uno en un papel antiguo, será casi seguro de la familia.",
    "Cangas, el de la otra rama, lo llevan unas 430. También es una buena pista.",
    "Los otros seis (Castillo, Cervera, Gómez, Martínez, Navarro y Rodríguez) son de los más corrientes de España: con ellos, un nombre suelto no demuestra nada."
   ],
   "s": [
    "ine"
   ]
  },
  {
   "h": "El apellido Arús lleva a Barcelona",
   "p": [
    "De los ocho apellidos, Arús es el que más puede contar, porque casi no hay. De las 255 personas que lo llevan en España, 207 nacieron en la provincia de Barcelona. En Valencia, cinco.",
    "Dentro de Barcelona, donde más pesa es en el Vallès Occidental. En Sant Quirze hay hasta una masía que se llama Ca n’Arús, aunque lleva ese nombre solo desde 1876.",
    "La familia cree que son de Requena y de Benaguasil. Las dos cosas pueden ser verdad: que el apellido naciera en el Vallès y que un Arús bajara a Valencia en algún momento. Saber cuándo y por qué sería una historia preciosa."
   ],
   "s": [
    "idescat",
    "dcvb"
   ]
  },
  {
   "h": "Dos Arús que no son de la familia",
   "p": [
    "Si buscáis «Arús» en internet saldrán dos personas. Rossend Arús, de Barcelona, que al morir en 1891 dejó su dinero para abrir una biblioteca pública: sigue abierta, con su nombre, en el paseo de Sant Joan.",
    "Y el poeta Joan Arús, de Castellar del Vallès, que vivió de 1891 a 1982.",
    "No consta parentesco con ninguno. Pero confirman que en el Vallès había Arús desde hace mucho."
   ],
   "s": [
    "idescat"
   ]
  }
 ],
 "tiempo": [],
 "recuerdos": [],
 "album": [],
 "fuentes": [
  "familia",
  "ine",
  "idescat",
  "dcvb",
  "ineNac",
  "fogaje"
 ],
 "preg": [
  "¿De qué pueblo era cada uno de los cuatro abuelos? Es lo primero y lo más importante: con el pueblo se puede buscar en los archivos; sin él, casi nada.",
  "El apellido Arús es rarísimo: solo 255 personas lo llevan de primero en toda España. ¿Se ha contado alguna vez de dónde venía?",
  "¿Cómo se llamaban los padres de cada abuelo? Es decir, los ocho bisabuelos, con sus dos apellidos si se saben.",
  "¿En qué año nació cada abuelo, aunque sea aproximado? ¿Y dónde se casaron?",
  "¿Alguien guarda el libro de familia? Ahí vienen los nombres de los padres y las fechas exactas.",
  "¿Hay partidas de nacimiento, de bautismo o de matrimonio en algún cajón? ¿Algún carné antiguo, una cartilla militar, una libreta de ahorros?",
  "¿Se recuerda a qué se dedicaban? ¿Campo, oficio, tienda, fábrica?",
  "¿La familia se movió de pueblo en algún momento? ¿Cuándo y por qué?",
  "¿Hay motes de casa, de esos que en los pueblos valen más que el apellido?",
  "¿Quién guarda las fotos antiguas? Aunque estén sueltas y sin nombres detrás.",
  "¿Hay alguien mayor a quien se pueda preguntar esta misma semana? Es la fuente más valiosa y la que más corre prisa."
 ],
 "lin": [
  [
   "bis1+bis2",
   "abuelo1",
   1
  ],
  [
   "bis1+bis2",
   "aurelio",
   1
  ],
  [
   "bis1+bis2",
   "anaMaria",
   1
  ],
  [
   "bis3+bis4",
   "abuela1",
   1
  ],
  [
   "bis3+bis4",
   "lina",
   1
  ],
  [
   "abuelo1+abuela1",
   "javier",
   1
  ],
  [
   "abuelo1+abuela1",
   "monica",
   1
  ],
  [
   "abuelo1+abuela1",
   "david",
   1
  ],
  [
   "javier+anaM",
   "carla",
   1
  ],
  [
   "javier+anaM",
   "pablo",
   1
  ]
 ],
 "bodas": [
  [
   "bis1",
   "bis2",
   1
  ],
  [
   "bis3",
   "bis4",
   1
  ],
  [
   "abuelo1",
   "abuela1",
   1
  ],
  [
   "javier",
   "anaM",
   1
  ]
 ],
 "origen": {
  "p": [
   "Ocho apellidos llegan hasta Carla y Pablo. Dos de ellos son rarísimos y valen su peso en oro; los otros seis los lleva media España.",
   "Esto no dice quiénes fueron los antepasados. Dice dónde hay que ponerse a buscarlos, que ya es mucho."
  ],
  "ap": [
   {
    "n": "Arús",
    "m": "Del nombre latino Arusius",
    "cifra": 255,
    "t": "El apellido más raro de la casa. En toda España solo 255 personas lo llevan de primero, y 207 de ellas nacieron en la provincia de Barcelona. En Valencia, cinco. Donde más pesa es en el Vallès Occidental: Castellar, Sant Quirze, Barberà, Sabadell, Terrassa. El Alcover-Moll, que es el diccionario serio del catalán, ya lo situaba allí hace casi un siglo, y dice que viene de un nombre de persona latino, Arusius. No es un pueblo ni un oficio: es el nombre de alguien lejanísimo que se quedó pegado a la familia. Es tan raro que, cuando aparezca uno en un papel antiguo, será casi seguro de la familia.",
    "mapa": [
     [
      "Vallès Occidental",
      79
     ],
     [
      "Barcelonès",
      41
     ],
     [
      "Baix Llobregat",
      26
     ],
     [
      "Maresme",
      18
     ],
     [
      "Vallès Oriental",
      14
     ],
     [
      "Resto de España",
      49
     ]
    ],
    "s": "El Idescat y el Alcover-Moll",
    "u": "https://www.idescat.cat/cognoms/?geo=3&id=82765&lang=es"
   },
   {
    "n": "Rodríguez",
    "m": "«Hijo de Rodrigo»",
    "cifra": 939214,
    "t": "El segundo apellido más frecuente de España. Se formó a la vez en cientos de sitios, cada vez que el hijo de un Rodrigo necesitaba un apellido. Hay Rodríguez en las cincuenta y dos provincias. Es de los más corrientes de España. Coincidir en él no significa nada: hace falta además el pueblo, la casa o la edad.",
    "mapa": null,
    "s": "El INE",
    "u": "https://www.ine.es/apellidos/"
   },
   {
    "n": "Castillo",
    "m": "Del castillo del pueblo",
    "cifra": 94139,
    "t": "Muy corriente, y por una razón bonita: en España hay castillos por todas partes, y en cada uno hubo gente a la que llamaron «los del castillo». Nació muchas veces, en sitios que no tienen nada que ver entre sí. Es de los más corrientes de España. Coincidir en él no significa nada: hace falta además el pueblo, la casa o la edad.",
    "mapa": null,
    "s": "El INE",
    "u": "https://www.ine.es/apellidos/"
   },
   {
    "n": "Cervera",
    "m": "De alguno de los pueblos llamados Cervera",
    "cifra": 13477,
    "t": "Lo llevan unas 13.400 personas. Viene de un nombre de lugar: hay una Cervera en Lleida, otra en Valencia y varias más, y todas tienen que ver con los ciervos. Pesa sobre todo en el este, con Valencia a la cabeza, lo que encaja con lo que cuenta la familia.",
    "mapa": [
     [
      "Valencia",
      "el 37%"
     ],
     [
      "Castellón",
      "mucho"
     ],
     [
      "Granada",
      "bastante"
     ],
     [
      "Lleida",
      "bastante"
     ]
    ],
    "s": "El INE",
    "u": "https://www.ine.es/apellidos/"
   }
  ],
  "mig": [
   [
    "Siglo XIII",
    "Antes no había apellidos",
    "La gente se llamaba por el padre, por el oficio o por el pueblo, y cambiaba de una generación a la siguiente. Juan el hijo de Pedro, Juan el herrero, Juan el de Cuenca.",
    "https://www.ine.es/apellidos/"
   ],
   [
    "1495",
    "Ni un Arús en Aragón",
    "En el recuento de casas del reino de Aragón aparecen 52.710 familias de 1.414 pueblos. No hay ni un Arús. El apellido es catalán, no aragonés: eso ya es saber algo.",
    "https://sobrecullidas.com/"
   ],
   [
    "1563",
    "La Iglesia manda apuntar",
    "El Concilio de Trento obliga a cada parroquia a llevar libros de bautizados, casados y difuntos. De ahí sale casi todo lo que hoy se puede encontrar de antes de 1870.",
    "https://www.mjusticia.gob.es/"
   ],
   [
    "1870",
    "Nace el Registro Civil",
    "Desde entonces los nacimientos, las bodas y las muertes se apuntan también en el ayuntamiento. Y en cada partida quedan los nombres de los padres y, muchas veces, de los cuatro abuelos.",
    "https://www.boe.es/buscar/act.php?id=BOE-A-2011-12628"
   ],
   [
    "Hoy",
    "Dos apellidos, una suerte",
    "En casi toda Europa el apellido de las mujeres se pierde en una generación. Aquí no: cada persona lleva el del padre y el de la madre. Por eso un árbol español se puede remontar el doble que un árbol inglés.",
    "https://www.ine.es/apellidos/"
   ]
  ]
 },
 "linaje": null,
 "limite": "Todavía no sabemos de qué pueblos viene la familia. Es lo primero que hay que averiguar, y está explicado en «Para preguntar».",
 "pueblo": "los Arús",
 "cabeza": "Los Arús y los Castillo",
 "foto": "portada-arus",
 "th": "La historia de los Arús",
 "pos": {
  "bis1": [
   166,
   480
  ],
  "bis2": [
   528,
   480
  ],
  "bis3": [
   980,
   480
  ],
  "bis4": [
   1342,
   480
  ],
  "aurelio": [
   181,
   900
  ],
  "anaMaria": [
   387,
   900
  ],
  "abuelo1": [
   593,
   900
  ],
  "abuela1": [
   915,
   900
  ],
  "lina": [
   1121,
   900
  ],
  "monica": [
   548,
   1340
  ],
  "david": [
   754,
   1340
  ],
  "javier": [
   960,
   1340
  ],
  "anaM": [
   1282,
   1340
  ],
  "carla": [
   1018,
   1780
  ],
  "pablo": [
   1224,
   1780
  ]
 },
 "mundo": [
  1768,
  2340
 ],
 "eras": [
  [
   460,
   "Los bisabuelos"
  ],
  [
   880,
   "Los abuelos"
  ],
  [
   1320,
   "Los padres"
  ],
  [
   1760,
   "Carla y Pablo"
  ]
 ],
 "grupos": [
  [
   347,
   384,
   "Los Arús",
   "#6d2a45"
  ],
  [
   1161,
   384,
   "Los Castillo",
   "#1d5a78"
  ]
 ],
 "panel": [
  [
   [
    "bis1",
    "bis2"
   ],
   "#6d2a45",
   "Los padres de Francisco"
  ],
  [
   [
    "bis3",
    "bis4"
   ],
   "#1d5a78",
   "Los padres de Concepción"
  ],
  [
   [
    "aurelio",
    "anaMaria",
    "abuelo1"
   ],
   "#6d2a45",
   "Los hermanos Arús Rodríguez"
  ],
  [
   [
    "abuela1",
    "lina"
   ],
   "#1d5a78",
   "Las hermanas Castillo Cervera"
  ],
  [
   [
    "monica",
    "david",
    "javier"
   ],
   "#6d2a45",
   "Los hermanos Arús Castillo"
  ],
  [
   [
    "carla",
    "pablo"
   ],
   "#6d2a45",
   ""
  ]
 ],
 "col": {
  "bis1": "#6d2a45",
  "bis2": "#6d2a45",
  "bis3": "#1d5a78",
  "bis4": "#1d5a78",
  "aurelio": "#6d2a45",
  "anaMaria": "#6d2a45",
  "abuelo1": "#6d2a45",
  "abuela1": "#1d5a78",
  "lina": "#1d5a78",
  "monica": "#6d2a45",
  "david": "#6d2a45",
  "javier": "#6d2a45",
  "carla": "#6d2a45",
  "pablo": "#6d2a45",
  "anaM": "#4c7638"
 },
 "centro": [
  1121,
  1520
 ],
 "ir": [
  [
   "Los padres",
   1121,
   1520
  ],
  [
   "Los abuelos",
   754,
   1080
  ],
  [
   "Los Arús",
   347,
   640
  ],
  [
   "Los Castillo",
   1161,
   640
  ],
  [
   "Carla y Pablo",
   1121,
   1940
  ]
 ]
};
