#!/bin/sh
set -eu
cd "$(dirname "$0")"
archive=SheWasHere-2.13.7.zip
tmp=$(mktemp "./$archive.XXXXXX")
trap 'rm -f "$tmp"' EXIT
cat "$archive".00[1-9] > "$tmp"
echo "ac54c27ad734dcf492d7e73b8fd23f90a13125655a8647eff1bf14f80c96360e  $tmp" | sha256sum -c -
mv "$tmp" "$archive"
echo "$archive"
