#!/bin/sh
set -eu
revision=e9b390d730b293a6a51ec455b77d7724843baa74

git init -q .sdk
cd .sdk
if ! git cat-file -e "$revision^{commit}" 2>/dev/null; then
  git fetch --depth=1 https://github.com/gl0wa/flippercast-sdk.git "$revision"
fi
git checkout -q --detach "$revision"
npm ci --ignore-scripts --no-audit --no-fund
npm run build
