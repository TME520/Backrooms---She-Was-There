#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
out="$PWD/Backrooms-0.6.14-Electron-r204-x86_64.AppImage"
work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT
root="$work/AppDir"
dest="$root/resources/app"
zip=electron-v45.8.2-linux-x64.zip
url=https://github.com/electron/electron/releases/download/v45.8.2
(
 cd "$work"
 curl -fLsS --retry 3 "$url/$zip" -o "$zip"
 curl -fLsS --retry 3 "$url/SHASUMS256.txt" -o sums
 expected=$(awk -v file="$zip" '{sub(/^\*/, "", $2);sub(/\r$/, "", $2);if ($2==file) print $1}' sums)
 [[ "$expected" =~ ^[0-9a-fA-F]{64}$ ]] || { echo "Missing checksum for $zip"; exit 1; }
 printf '%s  %s\n' "$expected" "$zip" | sha256sum -c -
 unzip -q "$zip" -d "$root"
)
mkdir -p "$dest"
cp electron/{AppRun,backrooms.desktop,backrooms.png} "$root/"
chmod +x "$root/AppRun" "$root/electron"
ln -s backrooms.png "$root/.DirIcon"
cp electron/{package.json,main.js,preload.js,store.js} "$dest/"
cp -r assets "$dest/"
python3 electron/build.py index.html "$dest/game.html"
node electron/start175.cjs "$dest/game.html"
node electron/start191.cjs "$dest/game.html"
cp Walk88.js "$dest/"
python3 electron/studio166.py "$dest/studio166.html"
node electron/studio166.cjs "$dest/studio166.html"
for f in mei.js wai.js walk71.js sellers72.webp sellers89.webp CREDITS-r*.md; do
 if [[ -f "$f" ]]; then cp "$f" "$dest/"; fi
done
node --check "$dest/main.js"
node --check "$dest/preload.js"
grep -q 'const current=204' "$dest/main.js"
grep -q 'R . Saluer' "$dest/game.html"
grep -q 'id="update125"' "$dest/game.html"
for f in "$dest"/assets/{photos126,hk137}.js "$dest"/face121-{1..4}.png; do test -s "$f"; done
echo '617aa77314d57c8b8e4fae9c3f0b35af7b30d5529cb69e98f64f92510ed98a46  electron/runtime-x86_64' | sha256sum -c -
offset=$(stat -c%s electron/runtime-x86_64)
mksquashfs "$root" "$work/game" -offset "$offset" -noappend -no-progress -comp gzip -Xcompression-level 2
dd if=electron/runtime-x86_64 of="$work/game" bs="$offset" count=1 conv=notrunc
chmod +x "$work/game"
test "$("$work/game" --appimage-offset)" = "$offset"
unsquashfs -o "$offset" -cat "$work/game" resources/app/game.html | cmp - "$dest/game.html"
unsquashfs -o "$offset" -cat "$work/game" resources/app/studio166.html | cmp - "$dest/studio166.html"
mv "$work/game" "$out"
sha256sum "$out"

