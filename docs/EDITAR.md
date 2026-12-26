# Cómo editar la web, paso a paso

No hace falta saber programar. Es casi todo copiar un bloque parecido y cambiarle las palabras.

## Antes de empezar

```bash
node web/build.js     # genera las páginas
./servidor/local.sh   # las sirve en http://localhost:8099
```

Si `build.js` se queja, te dice qué falta: una persona que no existe, una foto que no está,
una fuente sin definir. Son avisos útiles, no errores raros.

## 1. Alguien confirma un dato

Imagina que la abuela dice: «mi padre se llamaba Vicente y era de Requena».

Crea un fichero nuevo, por ejemplo `web/confirmado-enero.js`:

```js
// Lo que ha ido contando la familia. Va al final, así que manda sobre lo de antes.
{
const {P,FAM} = globalThis.X;
Object.assign(P.bis1, {
  n: 'Vicente Arús',
  cer: 'fam',                       // lo ha contado la familia
  mis: 0,                           // ya no es un desconocido
  cl: '',                           // quita el «falta su nombre»
  rel: 'El padre de Francisco',
  y: 'De Requena',
  p: ['Lo ha contado la abuela en enero: se llamaba Vicente y era de Requena.'],
});
}
```

Y añádelo a `web/orden.json`, **el último de la lista**:

```json
["base.js", "contenido.js", "disposicion.js", "confirmado-enero.js"]
```

Reconstruye y míralo. Si te has equivocado, borras el fichero y todo vuelve a estar como estaba.

## 2. Añadir a alguien nuevo

Dos pasos: la persona y su sitio.

```js
// la persona
P.tat1 = { n:'Joaquín Arús', rel:'¿El padre de Vicente?', cer:'hip',
  y:'Nacido hacia 1870', p:['Sale en el censo de 1900 en Requena, con 30 años.'],
  s:['censo1900'], r:[['¿Hijos?','bis1']] };
```

```js
// y su sitio, en disposicion.js, en la fila que le toque
o.fila(r[0]-480, ['tat1'], {x:o.pos.bis1[0]});
A.lin.push(['tat1','bis1',0]);   // 0 = línea de puntos, porque no está confirmado
```

Si no le das sitio, `build.js` no lo saca en la página. No pasa nada malo, simplemente no aparece.

## 3. Cambiar los textos de la historia

Están en `web/contenido.js`, en `A.caps` y `G.caps`. Cada capítulo es:

```js
cap('El título', ['Primer párrafo.','Segundo párrafo.'], ['fuente1'])
```

Y se le puede poner foto añadiendo `img:'nombre'` y `pie:'Lo que se ve'`.

## 4. La línea del tiempo

```js
FAM.arus.tiempo.push({
  y:'1931', t:'Nace Francisco', d:'Una o dos frases.',
  n:1,                    // 1 = es de la familia (punto amarillo); 0 = es del pueblo
  i:'foto1931',           // foto, opcional
  pf:'Pie de la foto',
  u:'https://...',        // la fuente, opcional
  g:['bis1','abuelo1']    // botones a las fichas de quien sale, opcional
});
```

Van en el orden en que se añaden: ordénalos tú por año.

## 5. Los colores

En `web/estilo.css`, arriba del todo. Cada página usa una clase (`b`, `c`, `d`) con su color.
Si quieres cambiar el de una rama, cambia su `--fam` y su `--pale`.

## 6. Antes de publicar

```bash
node pruebas/pantallas.js && node pruebas/fichas.js
```

Y si tienes el servidor montado:

```bash
./servidor/publicar.sh "lo que has cambiado"
```

## Cosas que conviene no hacer

- **No borres a nadie de `base.js`** si está nombrado en `disposicion.js`: quita antes su sitio.
- **No pongas datos de personas vivas** más allá de su nombre, si ellas no lo han dicho.
- **No cambies `app.js`** salvo que quieras tocar cómo funciona la página. El contenido no está ahí.
- **No subas nunca** la clave de subida ni las direcciones secretas al repositorio.
