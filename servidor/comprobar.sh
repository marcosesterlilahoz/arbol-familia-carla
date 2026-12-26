#!/bin/bash
# Compara, archivo por archivo, lo que hay en la web con lo que hay en web/publicado
set -a; . "${ARBOL_ENV:-$HOME/.arbol-carla.env}"; set +a
cd "$(dirname "$0")/../web/publicado" || exit 1
for x in "arus $RUTA_ARUS" "gomez $RUTA_GOMEZ"; do set -- $x; export D=$1 U=$2
  find $D -type f | xargs -P 12 -I{} sh -c 'z=$(curl -sI -m 20 "$WEB_URL/$U/${1#*/}" | tr -d "\r" | awk "tolower(\$1)==\"content-length:\"{print \$2}"); [ "$z" = "$(wc -c < "$1" | tr -d " ")" ] || echo "MAL $1"' _ {}
done; echo comprobado
