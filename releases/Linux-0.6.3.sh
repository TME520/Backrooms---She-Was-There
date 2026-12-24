#!/bin/sh
set -eu
cd "$(dirname "$0")"
name=Backrooms-0.6.3-Linux-x86_64.AppImage
tmp=$(mktemp "./$name.XXXXXX")
trap 'rm -f "$tmp"' EXIT
cat "$name".[0-9][0-9][0-9] > "$tmp"
expected=$(awk -v n="$name" '$2==n {print $1}' SHA256SUMS-0.6.3)
echo "$expected  $tmp" | sha256sum -c -
chmod +x "$tmp"
mv "$tmp" "$name"
echo "./$name"
