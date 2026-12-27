# El árbol de la familia de Carla

Dos páginas web, una por rama, con el árbol genealógico navegable, una ficha por persona,
línea del tiempo, álbum de fotos, la historia de los pueblos y las fuentes de cada dato.

- **Los Arús y los Castillo** — la familia del padre de Carla.
- **Los Gómez y los Navarro** — la familia de la madre.

**Ya están publicadas y se abren desde cualquier móvil, sin cuenta ni nada:**

- https://marcosesterlilahoz.github.io/arbol-familia-carla/arus/
- https://marcosesterlilahoz.github.io/arbol-familia-carla/gomez/

Y un índice con las dos: https://marcosesterlilahoz.github.io/arbol-familia-carla/

Salen de la rama `gh-pages`, que lleva solo las páginas ya generadas. Para actualizarlas:

```bash
node web/build.js
git worktree add /tmp/gh gh-pages
rm -rf /tmp/gh/arus /tmp/gh/gomez && cp -r web/publicado/arus web/publicado/gomez /tmp/gh/
cd /tmp/gh && git add -A && git commit -m "..." && git push origin gh-pages
cd - && git worktree remove /tmp/gh
```

Está hecho con el mismo motor que un árbol anterior de otra familia, ya rodado y probado,
pero **sin ningún dato de aquella**: todo lo que hay aquí es de esta familia o de archivos públicos.

---

## Lo primero: verlo

No hace falta instalar casi nada. Con Node y Python ya instalados:

```bash
./servidor/local.sh
```

Y abre http://localhost:8099/arus/ y http://localhost:8099/gomez/

Eso genera las páginas y las sirve en tu ordenador. No sube nada a internet.

---

## Cómo está montado

```
web/            el contenido y el programa que hace las páginas
  base.js       LAS PERSONAS. Es el fichero que más vas a tocar.
  contenido.js  historia, preguntas, álbum, recuerdos
  disposicion.js dónde va cada ficha en el árbol
  orden.json    en qué orden se leen los ficheros de datos
  paginas.json  título y portada de cada página
  build.js      genera web/publicado/ (no toques esto)
  app.js        el programa de la página (no hace falta tocarlo)
  estilo.css    los colores y la letra
  img/  src/    fotos y pantallazos de documentos
investigacion/  todo lo que se ha buscado, con sus fuentes
docs/           las guías: cómo seguir investigando y cómo editar
pruebas/        abren las páginas en un navegador y comprueban que nada se rompe
servidor/       para publicarlo en internet, si quieres
```

### La regla de oro del contenido

Los ficheros de datos se leen **en el orden que dice `web/orden.json`**, y
**lo último que se lee manda** sobre lo anterior. Por eso, cuando confirmes algo nuevo,
lo más seguro no es editar `base.js`: es **añadir un fichero nuevo al final**.
Así nunca rompes lo que ya funcionaba y se ve claro qué se ha ido sabiendo y cuándo.

---

## Añadir o cambiar una persona

Todas las personas están en `web/base.js`, dentro de `P`. Cada una tiene una clave corta
(`abuelo1`, `bis3`...) que es la que usan el árbol y los parentescos.

```js
P.bis1 = {
  n: 'Vicente Arús',          // el nombre
  rel: 'El padre de Francisco', // qué es de la familia
  cer: 'prob',                // certeza: ver abajo
  y: 'Nacido hacia 1898',     // el año, como quieras escribirlo
  mote: 'labrador',           // una línea en cursiva, opcional
  d: [['Nació','hacia 1898'],['Vivía en','Calle Mayor, 4']],  // la tabla de datos
  p: ['Un párrafo.', 'Otro párrafo.'],   // el texto de la ficha
  s: ['censo1930'],           // las fuentes, por su clave en SRC
  r: [['Se casó con','bis2'],['Hijos','abuelo1']],  // parientes
  f: 'foto-vicente',          // foto principal: web/img/foto-vicente.jpg
  g: ['calle1','era2'],       // más fotos, de su pueblo y su época
};
```

**La certeza (`cer`) es importante y se ve en la página:**

| valor | significa | cómo se ve |
|---|---|---|
| `si` | lo dice un documento | a color, sin interrogante |
| `fam` | lo ha contado la familia | a color, sin interrogante |
| `prob` | varias pruebas coinciden, pero ningún papel lo dice | apagado, con «?» |
| `hip` | es posible, poco más | apagado, con «?» |

Otros campos útiles: `viv:1` hace la ficha pequeña (para personas vivas, solo el nombre),
`mis:1` la dibuja con el borde discontinuo (alguien que existió pero cuyo nombre falta),
`abu:1` la hace grande, `ret:1` dice que la foto es su retrato de verdad y no una foto del pueblo.

**Si añades a alguien nuevo, dale también su sitio** en `web/disposicion.js`: su posición
(`o.fila(...)`), su línea hacia los padres (`A.lin`) y, si se casó, su matrimonio (`A.bodas`).
Luego `node web/build.js` te avisa si falta algo.

## Añadir una fuente

En `web/base.js`, dentro de `SRC`:

```js
SRC.censo1930 = {
  t: 'El censo de 1930 de Requena',      // título
  c: 'el censo de 1930',                  // cómo se nombra en los botones
  img: 'censo1930',                       // pantallazo: web/src/censo1930.jpg (opcional)
  d: 'Archivo Municipal de Requena',      // de dónde sale
  q: 'Arús Pérez, Vicente, 32, labrador', // la frase literal
  u: 'https://...'                        // el enlace
};
```

Lo bonito de esto es que cada dato de la web se puede comprobar: la ficha enseña el
pantallazo del papel y el enlace al original.

## Añadir una foto

1. Guarda la foto en `web/img/` como `.jpg` (ancho de unos 1200 px va bien).
2. Añádela al álbum, en `contenido.js` o en un fichero nuevo:

```js
FAM.arus.album.push({
  f:'boda1952', t:'La boda de los abuelos', c:'Qué se ve en la foto.',
  y:'1952', a:'Foto de la familia', u:'', k:'Familia'
});
```

`k` es la categoría, y sirve para los botones de filtro del álbum.

---

## Publicarlo en internet

Las páginas son ficheros estáticos: valen en cualquier sitio. Hay un servidor pequeño
preparado en `servidor/server.js`, pensado para que **cada página viva detrás de una
dirección secreta**, que no sale en Google ni se puede adivinar.

1. Súbelo a Railway, Fly, Render o donde prefieras, con estas variables:
   - `UPLOAD_KEY`: una clave larga que te inventes.
   - `SITIOS`: `arus-xxxxxxxx:arus,gomez-xxxxxxxx:gomez` (invéntate las dos direcciones largas).
   - `DATA_DIR`: una carpeta que no se borre (en Railway, un volumen montado en `/data`).
2. Crea en tu ordenador, **fuera del repositorio**, el fichero `~/.arbol-carla.env`:

```
WEB_URL=https://lo-que-sea.up.railway.app
UPLOAD_KEY=la-clave-larga
RUTA_ARUS=arus-xxxxxxxx
RUTA_GOMEZ=gomez-xxxxxxxx
```

3. Y ya puedes publicar con un solo comando:

```bash
./servidor/publicar.sh "qué has cambiado"
```

Eso genera las páginas, **pasa todas las pruebas y, si falla una sola, no publica nada**,
sube los archivos, comprueba uno por uno que han llegado bien y lo guarda en git.

**Nunca metas `UPLOAD_KEY` ni las direcciones secretas en el repositorio.**

---

## Las pruebas

```bash
node pruebas/pantallas.js   # móvil, iPad y ordenador, en vertical y horizontal
node pruebas/fichas.js      # abre todas las fichas y mira que no falte nada
node pruebas/fotos.js       # abre todas las fotos y fuentes
node pruebas/arrastrar.js   # que el árbol se arrastre y se pueda tocar
node pruebas/atras.js       # que el botón Atrás cierre las ventanas
node pruebas/ver.js /tmp    # saca una imagen del árbol entero y avisa si dos fichas se pisan
```

Necesitan Playwright con Chromium.

---

## Lo que ya hay dentro

| | Los Arús y los Castillo | Los Gómez y los Navarro |
|---|---|---|
| personas en el árbol | 16 | 12 |
| fotos en el álbum | 38 | 57 |
| momentos en «Año a año» | 16, de Benaguasil | 19, de Requena |
| recuerdos en «Así se vivía» | 35 | 35 |
| capítulos de historia | 7 | 5 |

Las fotos son postales de la Biblioteca Valenciana, vuelos del Instituto Geográfico Nacional
de 1956 y fotos de pueblos de España de archivos públicos. **Todas con licencia libre**, y cada
una lleva su autor y su enlace. Ninguna es de la familia todavía: ese hueco lo llenáis vosotros.

## Lo que se sabe y lo que falta

Lo que ha contado la familia está en el árbol y es seguro. Lo que falta, y es casi todo,
está en la pestaña **«Para preguntar»** de cada página.

**El dato que más falta es el pueblo de cada abuelo.** Con el pueblo se puede ir al Registro
Civil, al archivo municipal y a la parroquia, y de ahí salen los bisabuelos, los tatarabuelos
y a veces cuatro siglos. Sin el pueblo, por mucho que se busque, casi no se puede avanzar.

En `investigacion/` está todo lo que se ha buscado hasta ahora, con sus fuentes, incluidos
los caminos que no llevaron a ningún sitio, que también ahorran trabajo.
En `docs/COMO-SEGUIR.md` está explicado, paso a paso, cómo continuar.

---

## Una última cosa

Las fotos antiguas de archivos tienen sus autores y sus licencias, anotadas en cada una.
Esta web es para la familia. Y en los nombres de personas vivas hemos puesto solo lo que
hacía falta: ni direcciones, ni fechas, ni nada que no quieran contar ellos mismos.


## Dónde está la cosa, a 27 de diciembre de 2026

- **Los Arús y los Castillo:** 83 personas, 34 fuentes, 100 fotos.
- **Los Gómez y los Navarro:** 92 personas, 30 fuentes, 124 fotos.
- **31 investigaciones** en `investigacion/`, con sus fuentes y sus callejones sin salida.

Lo que la familia dio: Carla y Pablo, sus padres, sus tíos y sus cuatro abuelos. Todo lo
demás son vecinos de los pueblos, sacados de documentos, y la web dice en cada ficha que no
está probado que sean parientes.

**Los tres hallazgos que valen:**

1. Felipe y Dionisio Gómez Martínez, nombrados juntos en un documento del Ayuntamiento de
   Requena de 1992. Sitúa la rama materna en ese pueblo.
2. Ángeles Cangas, maestra destinada a dos aldeas de Requena en 1934, nacida en 1906. Podría
   ser la bisabuela: el apellido Cangas lo llevan 430 personas en toda España.
3. Los dos apellidos de la abuela paterna, Castillo y Cervera, están juntos en Benaguasil,
   Llíria y Vilamarxant, y en ninguno más. Sin decidir cuál de los tres.
