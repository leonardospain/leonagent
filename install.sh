#!/usr/bin/env bash
set -euo pipefail

CRAB="🦀"
NAME="LeonAgent"

print_banner() {
  printf "%s %s installer\n" "$CRAB" "$NAME"
  printf "%s UPDATE DAILY %s\n" "$CRAB" "$CRAB"
}

need_cmd() {
  command -v "$1" >/dev/null 2>&1
}

usage() {
  cat <<USAGE
Uso
  bash ./install.sh [opciones]

Opciones
  --no-onboard     No lanza el wizard al final
  --prefix DIR     Carpeta destino. Default: ~/.leonagent-src
  --dev            Usa perfil dev al ejecutar
  -h, --help       Ayuda
USAGE
}

NO_ONBOARD=0
PREFIX="${HOME}/.leonagent-src"
DEV=0

while [ $# -gt 0 ]; do
  case "$1" in
    --no-onboard) NO_ONBOARD=1; shift ;;
    --prefix) PREFIX="$2"; shift 2 ;;
    --dev) DEV=1; shift ;;
    -h|--help) usage; exit 0 ;;
    *) echo "Argumento desconocido: $1"; usage; exit 1 ;;
  esac
done

print_banner

if ! need_cmd node; then
  echo "Falta node"
  exit 1
fi
if ! need_cmd npm; then
  echo "Falta npm"
  exit 1
fi

mkdir -p "$PREFIX"
if [ ! -d "$PREFIX/.git" ]; then
  echo "Clonando repo en $PREFIX"
  git clone https://github.com/leonardospain/leonagent.git "$PREFIX"
fi

cd "$PREFIX"

echo "Instalando dependencias"
npm install

echo "Probando CLI"
node dist/entry.js --help >/dev/null

if [ "$NO_ONBOARD" -eq 1 ]; then
  echo "OK"
  exit 0
fi

if [ "$DEV" -eq 1 ]; then
  node dist/entry.js --dev onboard
else
  node dist/entry.js onboard
fi
