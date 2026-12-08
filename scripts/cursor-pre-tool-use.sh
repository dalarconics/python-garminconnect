#!/bin/sh
export PATH="$HOME/.local/bin:$PATH"
SCRIPT_DIR=$(CDPATH= cd -- "$(dirname "$0")" && pwd)
ROOT=$(dirname "$SCRIPT_DIR")
HOOK="$ROOT/.ies/hooks/pre-tool-use.sh"
if [ ! -f "$HOOK" ]; then echo "ies-os: hook no encontrado" >&2; exit 2; fi
payload=$(cat)
if [ -z "$payload" ]; then echo "ies-os: stdin vacio, permitido (Cursor)" >&2; exit 0; fi
printf %s "$payload" | sh "$HOOK" "$@"
