#!/bin/sh
# Builds dist/: index.html, game.js and models-data.js (the 3D models packed in a script).
# public/models/*.glb is used when it is present; otherwise the prebuilt ./models-data.js is copied in.
set -e
cd "$(dirname "$0")"
rm -rf dist && mkdir -p dist
npx esbuild src/main.js --bundle --minify --format=iife --target=es2019 --outfile=dist/game.js --log-level=warning
cp public/index.html dist/index.html
if [ -d public/models ] && ls public/models/*.glb >/dev/null 2>&1; then
  mkdir -p dist/models && cp public/models/*.glb dist/models/
  cp public/models/CREDITS.txt dist/CREDITS.txt 2>/dev/null || true
elif [ -f models-data.js ]; then
  cp models-data.js dist/models-data.js
else
  echo "build.sh: no public/models/*.glb and no models-data.js" >&2
  exit 1
fi
node tools/pack-models.mjs dist
du -sh dist dist/*
