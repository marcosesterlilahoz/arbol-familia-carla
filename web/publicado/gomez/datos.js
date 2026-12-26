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
    "Padres",
    "abuelo2"
   ],
   [
    "Padres",
    "abuela2"
   ],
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
   ],
   [
    "Hermana",
    "mangeles"
   ]
  ]
 },
 "mangeles": {
  "n": "María Ángeles",
  "ap": "Gómez Navarro",
  "rel": "",
  "cer": "fam",
  "viv": 1,
  "s": [
   "familia"
  ],
  "r": [
   [
    "Padres",
    "abuelo2"
   ],
   [
    "Padres",
    "abuela2"
   ],
   [
    "Hermana",
    "anaM"
   ]
  ]
 },
 "abuela2": {
  "n": "Ángeles",
  "ap": "Navarro Cangas",
  "rel": "La abuela materna",
  "cer": "fam",
  "viv": 1,
  "s": [
   "familia"
  ],
  "r": [
   [
    "Padres",
    "bis7"
   ],
   [
    "Padres",
    "bis8"
   ],
   [
    "Se casó con",
    "abuelo2"
   ],
   [
    "Hijos",
    "anaM"
   ],
   [
    "Hijos",
    "mangeles"
   ]
  ]
 },
 "abuelo2": {
  "n": "Felipe",
  "ap": "Gómez Martínez",
  "rel": "El abuelo materno",
  "cer": "fam",
  "viv": 1,
  "s": [
   "familia"
  ],
  "r": [
   [
    "Padres",
    "bis5"
   ],
   [
    "Padres",
    "bis6"
   ],
   [
    "Se casó con",
    "abuela2"
   ],
   [
    "Hijos",
    "anaM"
   ],
   [
    "Hijos",
    "mangeles"
   ],
   [
    "Hermano",
    "dionisio"
   ]
  ]
 },
 "dionisio": {
  "n": "Dionisio",
  "ap": "Gómez Martínez",
  "rel": "",
  "cer": "fam",
  "viv": 1,
  "s": [
   "familia"
  ],
  "r": [
   [
    "Padres",
    "bis5"
   ],
   [
    "Padres",
    "bis6"
   ],
   [
    "Hermano",
    "abuelo2"
   ]
  ]
 },
 "bis8": {
  "n": "¿…? Cangas",
  "rel": "La madre de Ángeles",
  "cer": "prob",
  "mis": 1,
  "cl": "Existió seguro, falta su nombre",
  "y": "",
  "d": [],
  "p": [
   "Lo sabemos por el apellido de sus hijos: Cangas. En España cada persona lleva el primer apellido del padre y el primero de la madre, así que este apellido tuvo que venir de aquí. Falta su nombre, y de qué pueblo era."
  ],
  "s": [],
  "r": [
   [
    "Se casó con",
    "bis7"
   ],
   [
    "Hijos",
    "abuela2"
   ]
  ],
  "fem": 1
 },
 "bis7": {
  "n": "¿…? Navarro",
  "rel": "El padre de Ángeles",
  "cer": "prob",
  "mis": 1,
  "cl": "Existió seguro, falta su nombre",
  "y": "",
  "d": [],
  "p": [
   "Lo sabemos por el apellido de sus hijos: Navarro. En España cada persona lleva el primer apellido del padre y el primero de la madre, así que este apellido tuvo que venir de aquí. Falta su nombre, y de qué pueblo era."
  ],
  "s": [],
  "r": [
   [
    "Se casó con",
    "bis8"
   ],
   [
    "Hijos",
    "abuela2"
   ]
  ],
  "fem": 0
 },
 "bis6": {
  "n": "¿…? Martínez",
  "rel": "La madre de Felipe",
  "cer": "prob",
  "mis": 1,
  "cl": "Existió seguro, falta su nombre",
  "y": "",
  "d": [],
  "p": [
   "Lo sabemos por el apellido de sus hijos: Martínez. En España cada persona lleva el primer apellido del padre y el primero de la madre, así que este apellido tuvo que venir de aquí. Falta su nombre, y de qué pueblo era."
  ],
  "s": [],
  "r": [
   [
    "Se casó con",
    "bis5"
   ],
   [
    "Hijos",
    "abuelo2"
   ],
   [
    "Hijos",
    "dionisio"
   ]
  ],
  "fem": 1
 },
 "bis5": {
  "n": "¿…? Gómez",
  "rel": "El padre de Felipe",
  "cer": "prob",
  "mis": 1,
  "cl": "Existió seguro, falta su nombre",
  "y": "",
  "d": [],
  "p": [
   "Lo sabemos por el apellido de sus hijos: Gómez. En España cada persona lleva el primer apellido del padre y el primero de la madre, así que este apellido tuvo que venir de aquí. Falta su nombre, y de qué pueblo era."
  ],
  "s": [],
  "r": [
   [
    "Se casó con",
    "bis6"
   ],
   [
    "Hijos",
    "abuelo2"
   ],
   [
    "Hijos",
    "dionisio"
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
 "rae": {
  "t": "La palabra «canga» en el diccionario",
  "c": "el diccionario",
  "d": "Real Academia Española y Real Academia Galega",
  "q": "canga. Del celta *cambĭca «madera curva», derivado de *cambos «curvo»",
  "u": "https://dle.rae.es/canga"
 }
};
const F={
 "clase": "c",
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
   "h": "El pueblo de los Cangas está donde nadie lo esperaba",
   "p": [
    "Cangas suena a Asturias, y de allí viene el nombre. Pero el pueblo de España donde más gente nace con ese apellido no está en el norte: está en Extremadura.",
    "Es Arroyo de San Serván, al lado de Mérida. Allí nacieron 58 personas con Cangas de primer apellido y 47 de segundo. En un pueblo de unos cuatro mil vecinos, eso es aproximadamente uno de cada treinta y seis: diez veces más que en cualquier otro sitio de España.",
    "Nadie ha escrito todavía por qué. Puede ser una sola familia del norte asentada allí hace siglos, o los caminos de la trashumancia, que durante siglos bajaron pastores de Asturias y León a invernar justo en esa comarca. Es una pista, no una prueba. Pero si algún día aparece un Cangas en los papeles de la familia, Arroyo de San Serván es el primer sitio donde mirar."
   ],
   "s": [
    "ineNac",
    "rae"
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
  "rae"
 ],
 "preg": [
  "¿De qué pueblo era cada uno de los cuatro abuelos? Es lo primero y lo más importante: con el pueblo se puede buscar en los archivos; sin él, casi nada.",
  "El apellido Cangas también es raro, unas 430 personas. Es asturiano y gallego de origen. ¿Se sabe cómo llegó a la familia?",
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
   "bis5+bis6",
   "abuelo2",
   1
  ],
  [
   "bis5+bis6",
   "dionisio",
   1
  ],
  [
   "bis7+bis8",
   "abuela2",
   1
  ],
  [
   "abuelo2+abuela2",
   "anaM",
   1
  ],
  [
   "abuelo2+abuela2",
   "mangeles",
   1
  ],
  [
   "anaM+javier",
   "carla",
   1
  ],
  [
   "anaM+javier",
   "pablo",
   1
  ]
 ],
 "bodas": [
  [
   "bis5",
   "bis6",
   1
  ],
  [
   "bis7",
   "bis8",
   1
  ],
  [
   "abuelo2",
   "abuela2",
   1
  ],
  [
   "anaM",
   "javier",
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
    "n": "Cangas",
    "m": "De los pueblos que se llaman Cangas",
    "cifra": 430,
    "t": "El apellido raro de esta rama: 430 personas de primero en toda España. Viene de un sitio. Hay tres pueblos llamados Cangas, dos en Asturias y uno en la ría de Vigo, y los tres están en una curva del río o donde se juntan dos. La palabra «canga» es el yugo de madera curvada con que se unce la pareja de vacas, y viene del celta cambĭca, «madera curva». Es tan raro que, cuando aparezca uno en un papel antiguo, será casi seguro de la familia.",
    "mapa": [
     [
      "Badajoz",
      90
     ],
     [
      "Asturias",
      75
     ],
     [
      "Madrid",
      44
     ],
     [
      "Bizkaia",
      37
     ],
     [
      "Barcelona",
      25
     ],
     [
      "Pontevedra",
      17
     ]
    ],
    "s": "El INE y el diccionario",
    "u": "https://www.ine.es/apellidos/widget?apellido=CANGAS"
   },
   {
    "n": "Navarro",
    "m": "«El que vino de Navarra»",
    "cifra": 176842,
    "t": "Lo llevan 176.842 personas: hay unos cuatrocientos Navarro por cada Cangas. Nació cuando alguien llegaba de Navarra a un sitio donde eso llamaba la atención, y el mote se le quedó. Es especialmente valenciano, murciano y aragonés. Es de los más corrientes de España. Coincidir en él no significa nada: hace falta además el pueblo, la casa o la edad.",
    "mapa": null,
    "s": "El INE",
    "u": "https://www.ine.es/apellidos/"
   },
   {
    "n": "Gómez",
    "m": "«Hijo de Gome»",
    "cifra": 496272,
    "t": "Medio millón de personas lo llevan. Gome era un nombre de persona medieval que hoy ya no se usa, pero que sobrevive en el apellido de medio millón de personas. Es de los más corrientes de España. Coincidir en él no significa nada: hace falta además el pueblo, la casa o la edad.",
    "mapa": null,
    "s": "El INE",
    "u": "https://www.ine.es/apellidos/"
   },
   {
    "n": "Martínez",
    "m": "«Hijo de Martín»",
    "cifra": 832396,
    "t": "El tercero más frecuente de España, y el más corriente de los ocho. San Martín era un santo popularísimo, así que hubo Martines por todas partes y, detrás, Martínez. Es de los más corrientes de España. Coincidir en él no significa nada: hace falta además el pueblo, la casa o la edad.",
    "mapa": null,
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
 "pueblo": "los Gómez",
 "cabeza": "Los Gómez y los Navarro",
 "foto": "portada-gomez",
 "th": "La historia de los Gómez",
 "pos": {
  "bis5": [
   166,
   480
  ],
  "bis6": [
   528,
   480
  ],
  "bis7": [
   980,
   480
  ],
  "bis8": [
   1342,
   480
  ],
  "dionisio": [
   387,
   900
  ],
  "abuelo2": [
   593,
   900
  ],
  "abuela2": [
   915,
   900
  ],
  "mangeles": [
   651,
   1340
  ],
  "anaM": [
   857,
   1340
  ],
  "javier": [
   1179,
   1340
  ],
  "carla": [
   915,
   1780
  ],
  "pablo": [
   1121,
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
   "Los Gómez",
   "#a35c16"
  ],
  [
   1161,
   384,
   "Los Navarro",
   "#4c7638"
  ]
 ],
 "panel": [
  [
   [
    "bis5",
    "bis6"
   ],
   "#a35c16",
   "Los padres de Felipe"
  ],
  [
   [
    "bis7",
    "bis8"
   ],
   "#4c7638",
   "Los padres de Ángeles"
  ],
  [
   [
    "dionisio",
    "abuelo2"
   ],
   "#a35c16",
   "Los hermanos Gómez Martínez"
  ],
  [
   [
    "abuela2"
   ],
   "#4c7638",
   ""
  ],
  [
   [
    "mangeles",
    "anaM"
   ],
   "#a35c16",
   "Las hermanas Gómez Navarro"
  ],
  [
   [
    "carla",
    "pablo"
   ],
   "#a35c16",
   ""
  ]
 ],
 "col": {
  "bis5": "#a35c16",
  "bis6": "#a35c16",
  "bis7": "#4c7638",
  "bis8": "#4c7638",
  "dionisio": "#a35c16",
  "abuelo2": "#a35c16",
  "abuela2": "#4c7638",
  "mangeles": "#a35c16",
  "anaM": "#a35c16",
  "carla": "#a35c16",
  "pablo": "#a35c16",
  "javier": "#6d2a45"
 },
 "centro": [
  1018,
  1520
 ],
 "ir": [
  [
   "Los padres",
   1018,
   1520
  ],
  [
   "Los abuelos",
   754,
   1080
  ],
  [
   "Los Gómez",
   347,
   640
  ],
  [
   "Los Navarro",
   1161,
   640
  ],
  [
   "Carla y Pablo",
   1018,
   1940
  ]
 ]
};
