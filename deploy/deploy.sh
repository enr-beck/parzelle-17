#!/usr/bin/env bash
# Veröffentlicht eine Fassung des Spiels. Läuft auf dem Server als deploy-parzelle, aufgerufen von .github/workflows/pages.yml:
#
#   ssh deploy-parzelle@host bash -s -- <Fassung> <Archiv> < deploy/deploy.sh
#
# Umgeschaltet wird mit einem Mal, niemand sieht eine halbe Fassung. Die drei neuesten bleiben. Zurück geht es mit:
#   ln -sfn <Ordner in /var/www/parzelle-17/releases> /var/www/parzelle-17/current
set -euo pipefail

VERSION=${1:?Aufruf: deploy.sh <Fassung> <Archiv>}
ARCHIVE=${2:?Archiv fehlt}
WEB_DIR=${TEST_WEB_DIR:-/var/www/parzelle-17} # TEST_WEB_DIR: nur für tests/deploy.js
CURRENT=$WEB_DIR/current
KEEP=3

fail() { echo "::error::$*" >&2; exit 1; }
[[ "$VERSION" =~ ^[0-9a-f]{40}$ ]] || fail "ungültige Fassung $VERSION"
[ -f "$ARCHIVE" ] || fail "Archiv $ARCHIVE nicht gefunden"

exec 9> "$WEB_DIR/.deploy.lock"
flock -w 120 9 || fail "eine andere Veröffentlichung läuft noch"

RELEASE=$(mktemp -d "$WEB_DIR/releases/$(date -u +%Y%m%dT%H%M%S%N)-XXXX")
trap 'rm -rf "$RELEASE"' ERR EXIT
tar -xzf "$ARCHIVE" -C "$RELEASE"
rm -f "$ARCHIVE"
[ "$(cat "$RELEASE/version.txt" 2> /dev/null)" = "$VERSION" ] || fail "im Archiv steckt nicht $VERSION"
for file in index.html game.js style.css sw.js; do
  [ -s "$RELEASE/$file" ] || fail "$file fehlt im Archiv"
done
# Caddy läuft als eigener Benutzer und muss nur lesen
chmod -R u=rwX,go=rX "$RELEASE"

ln -sfn "$RELEASE" "$CURRENT.new"
mv -T "$CURRENT.new" "$CURRENT"
trap - ERR EXIT

find "$WEB_DIR/releases" -mindepth 1 -maxdepth 1 -type d | sort -r | tail -n +$((KEEP + 1)) | while read -r old; do
  [ "$(readlink -f "$old")" = "$(readlink -f "$CURRENT")" ] || rm -rf "$old"
done
echo "$VERSION ist veröffentlicht"
