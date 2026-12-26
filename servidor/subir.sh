#!/bin/bash
# Sube web/publicado a la web. Necesita, FUERA del repositorio, el fichero ~/.arbol-carla.env con:
#   WEB_URL=https://...        la dirección del servidor
#   UPLOAD_KEY=...             la clave para subir (larga, secreta)
#   RUTA_ARUS=arus-xxxxxxxx    la dirección secreta de la página de los Arús
#   RUTA_GOMEZ=gomez-xxxxxxxx  la de los Gómez
set -a; . "${ARBOL_ENV:-$HOME/.arbol-carla.env}"; set +a
cd "$(dirname "$0")/../web/publicado" || exit 1
find arus gomez -type f | xargs -P 8 -I{} sh -c '
  r=$( [ "${1%%/*}" = arus ] && echo "$RUTA_ARUS" || echo "$RUTA_GOMEZ" )
  z=$(curl -sI -m 20 "$WEB_URL/$r/${1#*/}" | tr -d "\r" | awk "tolower(\$1)==\"content-length:\"{print \$2}")
  case "$1" in *.jpg|*.png) [ "$z" = "$(wc -c < "$1" | tr -d " ")" ] && exit 0;; esac
  c=$(curl -s -o /dev/null -m 60 --retry 3 -w "%{http_code}" -X PUT -H "x-upload-key: $UPLOAD_KEY" --data-binary @"$1" "$WEB_URL/_put/$1")
  [ "$c" = 200 ] && echo "subido $1" || echo "FALLO $c $1"' _ {}
