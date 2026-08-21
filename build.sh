#!/usr/bin/env bash
# Packages the extension into a zip for Chrome Web Store upload.
set -euo pipefail

cd "$(dirname "$0")"

NAME="curl-load-workspace-launcher"
VERSION=$(node -p "require('./manifest.json').version")
OUT="dist/${NAME}-${VERSION}.zip"

rm -rf dist
mkdir -p dist

zip -r "$OUT" \
  manifest.json \
  config.js \
  options.html options.js \
  popup.html popup.js \
  styles.css \
  icons \
  -x ".*"

echo "Built $OUT"