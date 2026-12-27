# El correo para Carla

Copia de aquí abajo y pégalo. La segunda parte es para que ella se la dé a su Claude.

---

**Asunto: El árbol de tu familia**

Carla,

Te he montado el árbol genealógico de tu familia, con las dos ramas. Son dos páginas web, se
abren desde el móvil y no hace falta cuenta ni nada:

- **Los Arús y los Castillo**, la familia de tu padre:
  https://marcosesterlilahoz.github.io/arbol-familia-carla/arus/
- **Los Gómez y los Navarro**, la de tu madre:
  https://marcosesterlilahoz.github.io/arbol-familia-carla/gomez/

Cada una tiene el árbol, que se arrastra como un mapa, una ficha por persona, la historia de
los apellidos, fotos antiguas de los pueblos, cómo se vivía allí y, al final, las preguntas
que hay que hacer en casa.

**Lo que ha salido**

- **Lo de Requena era verdad, y hay un papel.** En 1992 el Ayuntamiento de Requena publicó los
  lindes de un camino con los nombres de los vecinos de alrededor, y dice: «José Gómez Asensio
  i **Dionisio i Felipe Gómez Martínez**». Tu abuelo y su hermano, con sus dos apellidos,
  juntos, en ese pueblo.
- **Y puede que hayamos encontrado a una bisabuela.** En septiembre de 1934 destinaron a una
  maestra llamada **Ángeles Cangas** a dos aldeas de Requena, el Rebollar y el Villar. Había
  nacido el 12 de agosto de 1906 y en 1936 estaba en el censo del pueblo. Tu abuela se llama
  Ángeles Navarro Cangas, y Cangas lo llevan cuatrocientas treinta personas en toda España.
  No está probado, pero se le parece mucho. **Pregunta en casa si una bisabuela fue maestra.**
- **La rama de tu padre viene del Camp de Túria**, pero no sabemos de cuál de los tres pueblos:
  Benaguasil, Llíria o Vilamarxant. En los tres hay gente que se apellida Castillo Cervera, y
  en los tres eran de las familias más numerosas. El alcalde de Benaguasil en 1905 se llamaba
  Juan Bautista Cervera Arrué.
- **Arús no es valenciano.** De las 255 personas que lo llevan en España, 207 nacieron en la
  provincia de Barcelona. La más antigua con fecha es Antonia Arús Lluís, muerta en Terrassa en
  1912 con noventa y tres años: nació hacia 1819.
- **Y hemos llegado hasta 1750.** Una partida de boda de Requena de 1841 nombra a los novios,
  a sus padres y a sus cuatro abuelos. El más antiguo, Tomás Gómez, tuvo que nacer hacia 1750.

**Lo que falta, y solo lo sabe tu familia**

De qué pueblo era cada abuelo y cómo se llamaban los ocho bisabuelos. Está todo en la pestaña
«Para preguntar» de cada página, pensada para sacarla en una comida. Si tu padre o tu madre
contestan tres o cuatro de esas preguntas, el árbol crece el doble.

Un abrazo.

---

## Para que se lo pegue a su Claude

Hola. Tengo un árbol genealógico de mi familia a medio hacer, en este repositorio de GitHub:

**https://github.com/marcosesterlilahoz/arbol-familia-carla**

Clónalo y léete primero el `README.md`, y luego `docs/COMO-SEGUIR.md` y `docs/EDITAR.md`. En
`investigacion/` está todo lo que ya se ha buscado, con sus fuentes y también los callejones
sin salida, para no repetirlos.

En resumen: son dos páginas web, una por rama de la familia, hechas con un motor propio.
`node web/build.js` las genera y `./servidor/local.sh` las sirve en http://localhost:8099 .
El contenido está en ficheros de datos que se leen en el orden de `web/orden.json`, y lo
último que se lee manda, así que para añadir cosas nuevas se crea un fichero y se pone al
final de esa lista. Las páginas publicadas salen de la rama `gh-pages`.

Lo que sabemos con certeza llega hasta mis cuatro abuelos: Francisco Arús Rodríguez y
Concepción Castillo Cervera por parte de padre, y Felipe Gómez Martínez y Ángeles Navarro
Cangas por parte de madre. De los ocho bisabuelos solo conocemos el apellido.

Lo que me gustaría hacer:

1. Preguntar en casa de qué pueblo era cada abuelo y cómo se llamaban sus padres, y meter esas
   respuestas en el árbol. Ayúdame a preparar las preguntas y luego a escribirlas en la web.
2. Con los pueblos confirmados, pedir las partidas literales de nacimiento al Registro Civil.
   En `docs/COMO-SEGUIR.md` está explicado a quién escribir y hay una carta modelo.
3. Escanear las fotos antiguas que tenga la familia y ponerlas en las fichas de cada persona.

Dos reglas que quiero mantener: cada dato con su fuente y su grado de certeza, y de las
personas vivas solo el nombre, nada más.

Empieza leyendo el repositorio y dime qué ves y por dónde propones seguir.
