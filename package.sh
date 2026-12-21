#!/bin/sh
set -eu
cd "$(dirname "$0")"
tmp=$(mktemp -d)
trap 'rm -f "$tmp/marks.zip"; rmdir "$tmp"' EXIT
COPYFILE_DISABLE=1 zip -Xq "$tmp/marks.zip" Info.json main.js sidebar.html preferences.html LICENSE
unzip -tq "$tmp/marks.zip"
mv "$tmp/marks.zip" iina-marks.iinaplgz
