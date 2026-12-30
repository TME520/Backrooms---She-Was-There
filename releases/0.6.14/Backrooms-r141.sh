#!/usr/bin/env bash
set -euo pipefail
base=https://github.com/TME520/Backrooms---She-Was-There/releases/download/v0.6.14-r141-2
file=Backrooms-0.6.14-Electron-r141-x86_64.AppImage
tmp=$(mktemp -d ./.backrooms-XXXXXX)
trap 'rm -rf -- "$tmp"' EXIT
(
 cd "$tmp"
 for asset in "$file" "$file.sha256"; do
   curl -fL --retry 3 -o "$asset" "$base/$asset"
 done
 sha256sum -c "$file.sha256"
 chmod +x "$file"
)
mv -T "$tmp/$file" "./$file"
echo "Pour jouer, lancez ./$file"
