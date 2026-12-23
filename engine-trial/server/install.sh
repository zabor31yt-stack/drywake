#!/bin/bash
# Installs the Drywake engine trial as two background services. Safe to run again.
set -euo pipefail
[ "$(uname -m)" = x86_64 ] || { echo "This build is for x86_64 servers only."; exit 1; }
SRC=$(cd "$(dirname "$0")" && pwd)
sudo systemctl stop drywake-game drywake-web 2>/dev/null || true
id drywake >/dev/null 2>&1 || sudo useradd --system --no-create-home --shell /usr/sbin/nologin drywake
sudo mkdir -p /opt/drywake && sudo rm -rf /opt/drywake/game /opt/drywake/web /opt/drywake/lib
sudo cp -r "$SRC/game" "$SRC/web" "$SRC/lib" "$SRC/web-server.py" /opt/drywake/
sudo chown -R root:root /opt/drywake && sudo chown -R drywake:drywake /opt/drywake/game && sudo chmod -R a+rX /opt/drywake
sudo tee /etc/systemd/system/drywake-game.service >/dev/null <<U
[Unit]
Description=Drywake game server
After=network-online.target
[Service]
User=drywake
WorkingDirectory=/opt/drywake/game
ExecStart=/opt/drywake/lib/ld-linux-x86-64.so.2 --library-path /opt/drywake/lib /opt/drywake/game/server
Restart=on-failure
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
ExecStart=/usr/bin/python3 /opt/drywake/web-server.py
Restart=on-failure
NoNewPrivileges=yes
[Install]
WantedBy=multi-user.target
U
for p in 8080 4011; do sudo iptables -C INPUT -p tcp --dport $p -j ACCEPT 2>/dev/null || sudo iptables -I INPUT 1 -p tcp --dport $p -j ACCEPT; done
command -v netfilter-persistent >/dev/null && sudo netfilter-persistent save >/dev/null 2>&1 || true
sudo systemctl daemon-reload && sudo systemctl enable --now drywake-game drywake-web >/dev/null 2>&1
sleep 6
for s in drywake-game drywake-web; do echo "$s: $(systemctl is-active $s)"; done
for p in 8080 4011; do timeout 3 bash -c "exec 3<>/dev/tcp/127.0.0.1/$p" 2>/dev/null && echo "port $p: ok" || echo "port $p: not answering"; done
echo "If everything is ok here, open TCP 8080 and 4011 in the Oracle security list."
