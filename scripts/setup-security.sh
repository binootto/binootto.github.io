#!/usr/bin/env bash
set -euo pipefail

HOOK_SRC="scripts/git-hooks/pre-commit"
HOOK_DST=".git/hooks/pre-commit"

if [ ! -d ".git" ]; then
  echo "Diretório .git não encontrado. Execute 'git init' primeiro."
  exit 1
fi

cp "$HOOK_SRC" "$HOOK_DST"
chmod +x "$HOOK_DST"
echo "Hook de segurança pre-commit instalado em $HOOK_DST."
