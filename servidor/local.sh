#!/bin/bash
# Ver las páginas en tu ordenador, sin internet ni cuentas. Luego abre http://localhost:8099
cd "$(dirname "$0")/.." || exit 1
node web/build.js || exit 1
echo; echo "  Los Arús y los Castillo  ->  http://localhost:8099/arus/"
echo "  Los Gómez y los Navarro  ->  http://localhost:8099/gomez/"; echo
cd web/publicado && exec python3 -m http.server 8099
