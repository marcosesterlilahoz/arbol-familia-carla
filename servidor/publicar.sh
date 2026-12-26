#!/bin/bash
# Genera, pasa todas las pruebas, publica y guarda en git. Uso: servidor/publicar.sh "qué cambia"
# Si falla una sola prueba, NO publica nada: la web se queda como estaba.
cd "$(dirname "$0")/.." || exit 1
node web/build.js || exit 1
T=$(mktemp -d)
(timeout 55 node pruebas/pantallas.js >$T/a 2>&1 & timeout 55 node pruebas/fotos.js >$T/b 2>&1 & timeout 45 node pruebas/fichas.js >$T/c 2>&1 & timeout 45 node pruebas/arrastrar.js >$T/d 2>&1 & timeout 40 node pruebas/atras.js >$T/f 2>&1 & timeout 45 node pruebas/ver.js $T >$T/e 2>&1 & wait)
cat $T/a $T/b $T/c $T/f; grep 'BIEN\|MAL' $T/d; grep -v filas $T/e
if grep -q MAL $T/a $T/d $T/f || ! grep -q BIEN $T/f || ! grep -q '^fin' $T/a || [ "$(grep -c 'mal: \[\]' $T/b)" != 2 ] || [ "$(grep -c '"bad":\[\]} errores \[\]' $T/c)" != 2 ] || [ "$(grep -c 'pisan: \[\]' $T/e)" != 2 ]; then echo 'NO PUBLICO: falla una prueba'; exit 1; fi
[ -f "${ARBOL_ENV:-$HOME/.arbol-carla.env}" ] && { ./servidor/subir.sh | awk '{print $1}' | sort | uniq -c; ./servidor/comprobar.sh; } || echo '(sin ~/.arbol-carla.env: no subo a la web, solo guardo)'
git add -A; git commit -qm "$1"; git push -q origin main 2>&1 | tail -1; git status -sb | head -1
