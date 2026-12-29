#!/usr/bin/env bash
# Richtet das Spiel einmalig auf dem Server von Quadrant Reign ein. Lässt sich gefahrlos wiederholen. Siehe README.md.
#
#   sudo bash setup.sh <Datei mit öffentlichem Schlüssel>
#
# Braucht Caddy, das deploy/setup-server.sh aus quadrant-reign einrichtet. Legt einen Benutzer an:
#   deploy-parzelle  SSH-Benutzer für GitHub Actions, ihm gehört /var/www/parzelle-17, sonst darf er nichts
# Die anderen Projekte bleiben unberührt, bis auf die Zeile im Caddyfile, die /etc/caddy/sites einbindet, falls sie fehlt.
# PRINT=site gibt nur die Seite für Caddy aus und ändert nichts.
set -euo pipefail

DOMAIN=parzelle-17.softcapgames.com
APP=parzelle-17
WEB_DIR=${TEST_WEB_DIR:-/var/www/$APP} # TEST_WEB_DIR: nur für tests/deploy.js
DEPLOY_USER=deploy-parzelle
CADDYFILE=/etc/caddy/Caddyfile
SITES_DIR=/etc/caddy/sites

step() { echo; echo "==> $*"; }
fail() { echo "$*" >&2; exit 1; }

# Kein Zugriffsprotokoll: Das verspricht der Datenschutzhinweis der Website.
# Spiel und Intro setzen Stile in der Seite, deshalb sind sie erlaubt, Skripte nicht.
site() {
  cat <<EOF
$DOMAIN {
	header {
		Strict-Transport-Security "max-age=31536000"
		Content-Security-Policy "default-src 'none'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self' data:; connect-src 'self'; manifest-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'"
		X-Content-Type-Options "nosniff"
		Referrer-Policy "no-referrer"
		-Server
	}
	header Cache-Control "no-cache"
	root * $WEB_DIR/current
	encode zstd gzip
	file_server
}
EOF
}

if [ "${PRINT:-}" = site ]; then site; exit 0; fi

KEY_FILE=${1:?Aufruf: setup.sh <Datei mit öffentlichem Schlüssel>}
[ "$(id -u)" -eq 0 ] || fail "bitte als root ausführen"
[ -s "$KEY_FILE" ] || fail "$KEY_FILE fehlt oder ist leer"
{ [ "$(wc -l < "$KEY_FILE")" -le 1 ] && ssh-keygen -lf "$KEY_FILE" > /dev/null; } || fail "$KEY_FILE ist kein einzelner öffentlicher Schlüssel"
{ command -v caddy > /dev/null && [ -f "$CADDYFILE" ]; } || fail "Caddy fehlt, zuerst setup-server.sh aus quadrant-reign ausführen"

step "Benutzer und Ordner"
id "$DEPLOY_USER" > /dev/null 2>&1 || useradd --create-home --user-group --shell /bin/bash "$DEPLOY_USER"
install -d -o root -g root -m 755 /var/www
install -d -o "$DEPLOY_USER" -g "$DEPLOY_USER" -m 755 "$WEB_DIR" "$WEB_DIR/releases"
DEPLOY_HOME=$(getent passwd "$DEPLOY_USER" | cut -d: -f6)
install -d -o "$DEPLOY_USER" -g "$DEPLOY_USER" -m 700 "$DEPLOY_HOME/.ssh" "$DEPLOY_HOME/incoming"
# restrict: nur Befehle und scp, keine Weiterleitungen, kein Terminal
sed 's/^/restrict /' "$KEY_FILE" > "$DEPLOY_HOME/.ssh/authorized_keys"
chown "$DEPLOY_USER:$DEPLOY_USER" "$DEPLOY_HOME/.ssh/authorized_keys"
chmod 600 "$DEPLOY_HOME/.ssh/authorized_keys"

step "Seite $DOMAIN in Caddy"
BACKUP=$CADDYFILE.before-$APP
install -d -o root -g root -m 755 "$SITES_DIR"
SITE_FILE=$SITES_DIR/$APP.caddy
OLD_SITE=$(mktemp)
[ ! -f "$SITE_FILE" ] || cp "$SITE_FILE" "$OLD_SITE"
cp -p "$CADDYFILE" "$BACKUP"
site > "$SITE_FILE"
grep -qF "import $SITES_DIR/*.caddy" "$CADDYFILE" || printf '\nimport %s/*.caddy\n' "$SITES_DIR" >> "$CADDYFILE"
# Hinter demselben Caddy laufen die anderen Spiele: Was die Prüfung nicht besteht, wird zurückgenommen
if ! caddy validate --config "$CADDYFILE" --adapter caddyfile || ! systemctl reload caddy; then
  cp -p "$BACKUP" "$CADDYFILE"
  if [ -s "$OLD_SITE" ]; then cp "$OLD_SITE" "$SITE_FILE"; else rm -f "$SITE_FILE"; fi
  systemctl reload caddy || true
  fail "Caddy nimmt die Seite nicht an, die bisherige Konfiguration gilt wieder"
fi
rm -f "$OLD_SITE"

echo
echo "Fertig. Caddy holt jetzt das Zertifikat, das Spiel erscheint mit der ersten Veröffentlichung."
