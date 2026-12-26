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

- Lo de Requena y Benaguasil era verdad, y cada pueblo es de una rama. En **Benaguasil** el
  apellido Cervera es noventa y una veces más frecuente que en la media de España: tu abuela
  Concepción casi seguro venía de allí o de un pueblo pegado. Y en **Requena** hay tierras a
  nombre de un Gómez Martínez y de una Navarro Cangas, los dos apellidos de tus abuelos
  maternos, en el mismo término.
- **Arús no es valenciano.** De las 255 personas que lo llevan en España, 207 nacieron en la
  provincia de Barcelona. Así que esa rama bajó de Cataluña, y probablemente no hace tanto.
- **Cangas** es el otro apellido raro: 430 personas, y el pueblo donde más hay no está en
  Asturias sino en Extremadura, en Arroyo de San Serván, al lado de Mérida.
- En el mapa de Benaguasil de 1905, tres casas de campo seguidas son de Vicente, Miguel y
  Bautista **Cervera**. Y el alcalde del pueblo en 1905 se llamaba Juan Bautista Cervera.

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
