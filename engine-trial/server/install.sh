#!/bin/bash
# Installs or updates Drywake as two background services. Safe to run again.
# The new version is checked first; if it does not start, the previous one comes back.
# Usage: install.sh [folder with the package]; by default the folder of this script.
set -euo pipefail
[ "$(id -u)" = 0 ] || exec sudo bash "$0" "$@"
# one installation at a time, by hand or by the timer: they share the same folders
exec 9>/run/drywake-install.lock; flock -w 600 9 || { echo "Another installation is still running."; exit 1; }
[ "$(uname -m)" = x86_64 ] || { echo "This build is for x86_64 servers only."; exit 1; }
SRC=$(cd "${1:-$(dirname "$0")}" && pwd); D=/opt/drywake
KEY=game/Workspace/TutorialChannel.key; SAVED=/etc/drywake/channel.key   # the saved key is written by auto-update.sh
for f in game/server game/Resources/Scripts.fores game/Resources/Maps.fores lib/ld-linux-x86-64.so.2 web/index.html web/start.html web/FOMM_Client.wasm web/Resources-0.data web-server.py; do
  [ -s "$SRC/$f" ] || { echo "Package is incomplete: $f"; exit 1; }
done
[ -z "$(find "$SRC" -type l)" ] || { echo "Links are not allowed in the package."; exit 1; }
# the client is built for one server key. A package from GitHub has no key, only its fingerprint; once a key is saved here, any other is refused
if [ -s "$SRC/$KEY" ]; then PRINT=$(sha256sum "$SRC/$KEY" | cut -d' ' -f1)
elif [ -s "$SRC/channel-key.sha256" ]; then PRINT=$(cat "$SRC/channel-key.sha256"); [ -s $SAVED ] || { echo "No saved key on this server."; exit 1; }
else echo "Package is incomplete: no key and no fingerprint."; exit 1; fi
if [ -s $SAVED ] && [ "$(sha256sum $SAVED | cut -d' ' -f1)" != "$PRINT" ]; then
  echo "The package was built for another channel key. To change the key on purpose, first remove $SAVED, install by hand and run the auto-update setup again."; exit 1
fi
python3 -c "import ast,sys; ast.parse(open(sys.argv[1]).read())" "$SRC/web-server.py"
id drywake >/dev/null 2>&1 || sudo useradd --system --no-create-home --shell /usr/sbin/nologin drywake
sudo rm -rf $D.new && sudo mkdir -p $D.new
sudo cp -r "$SRC/game" "$SRC/web" "$SRC/lib" "$SRC/web-server.py" $D.new/
[ -s "$SRC/$KEY" ] || { sudo mkdir -p $D.new/game/Workspace && sudo install -m 600 $SAVED $D.new/$KEY; }
sudo chown -R root:root $D.new && sudo chown -R drywake:drywake $D.new/game && sudo chmod -R a+rX $D.new
sudo chmod 600 $D.new/$KEY
sudo tee /etc/systemd/system/drywake-game.service >/dev/null <<U
[Unit]
Description=Drywake game server
After=network-online.target
[Service]
User=drywake
WorkingDirectory=$D/game
ExecStart=$D/lib/ld-linux-x86-64.so.2 --library-path $D/lib $D/game/server
Restart=always
RestartSec=3
MemoryMax=600M
NoNewPrivileges=yes
[Install]
WantedBy=multi-user.target
U
sudo tee /etc/systemd/system/drywake-web.service >/dev/null <<U
[Unit]
Description=Drywake web page
[Service]
User=drywake
ExecStart=/usr/bin/python3 $D/web-server.py
Restart=always
RestartSec=3
MemoryMax=200M
TasksMax=600
NoNewPrivileges=yes
ProtectSystem=strict
[Install]
WantedBy=multi-user.target
U
sudo iptables -C INPUT -p tcp --dport 8080 -j ACCEPT 2>/dev/null || sudo iptables -I INPUT 1 -p tcp --dport 8080 -j ACCEPT
command -v netfilter-persistent >/dev/null && sudo netfilter-persistent save >/dev/null 2>&1 || true
healthy() { for i in $(seq 1 15); do sleep 2; [ "$(curl -s --max-time 4 http://127.0.0.1:8080/ready)" = ok ] && return 0; done; return 1; }
start() { sudo systemctl daemon-reload; sudo systemctl enable drywake-game drywake-web >/dev/null 2>&1; sudo systemctl restart drywake-game drywake-web; }
sudo systemctl stop drywake-game drywake-web 2>/dev/null || true
sudo rm -rf $D.old; [ -d $D ] && sudo mv $D $D.old
sudo mv $D.new $D
# a failed start must not stop the script here: the way back is below
start || echo "The services did not start."
if healthy; then echo "UPDATED: game and page answer"; exit 0; fi
echo "New version does not answer."
if [ -d $D.old ]; then
  sudo systemctl stop drywake-game drywake-web || true
  sudo rm -rf $D.bad; sudo mv $D $D.bad; sudo mv $D.old $D; start || true
  if healthy; then echo "Previous version is back."; else echo "Previous version is in place but does not answer. Look: sudo journalctl -u drywake-game -n 50"; fi
fi
exit 1
