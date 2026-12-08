#!/bin/sh
export PATH="$HOME/.local/bin:$PATH"
SCRIPT_DIR=$(CDPATH= cd -- "$(dirname "$0")" && pwd)
ROOT=$(dirname "$SCRIPT_DIR")
if [ ! -f "$ROOT/.ies/hooks/pre-tool-use.sh" ]; then
  ROOT="${CURSOR_PROJECT_DIR:-}"
  if [ -z "$ROOT" ] || [ ! -f "$ROOT/.ies/hooks/pre-tool-use.sh" ]; then
    ROOT=$(git -C "${CURSOR_PROJECT_DIR:-.}" rev-parse --show-toplevel 2>/dev/null) || ROOT="$(pwd)"
  fi
fi
exec sh "$ROOT/.ies/hooks/pre-tool-use.sh" "$@"
