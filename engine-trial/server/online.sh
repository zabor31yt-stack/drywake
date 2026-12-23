#!/bin/bash
# Puts the Drywake trial on a public https address through a Cloudflare quick tunnel.
# The server only makes an outgoing connection, so no ports have to be opened. Safe to run again.
set -euo pipefail
SRC=$(cd "$(dirname "$0")" && pwd)
sudo cp "$SRC/web-server.py" /opt/drywake/web-server.py
sudo systemctl restart drywake-web
if ! echo "758796d8fdea3c095a6899865e50a7a80b99d12d63a6e0e881ac14dcb1da51c2  /opt/drywake/cloudflared" | sha256sum -c --status 2>/dev/null; then
  curl -fsSL -o /tmp/cloudflared https://github.com/cloudflare/cloudflared/releases/download/2026.12.2/cloudflared-linux-amd64
  echo "758796d8fdea3c095a6899865e50a7a80b99d12d63a6e0e881ac14dcb1da51c2  /tmp/cloudflared" | sha256sum -c --status || { echo "Download is damaged, stopping."; exit 1; }
  sudo systemctl stop drywake-tunnel 2>/dev/null || true
  sudo install -m 755 /tmp/cloudflared /opt/drywake/cloudflared && rm -f /tmp/cloudflared
fi
sudo tee /etc/systemd/system/drywake-tunnel.service >/dev/null <<U
[Unit]
Description=Drywake public address (Cloudflare quick tunnel)
After=network-online.target drywake-web.service
[Service]
User=drywake
ExecStart=/opt/drywake/cloudflared tunnel --no-autoupdate --url http://127.0.0.1:8080
Restart=on-failure
RestartSec=5
NoNewPrivileges=yes
[Install]
WantedBy=multi-user.target
U
sudo systemctl daemon-reload && sudo systemctl enable drywake-tunnel >/dev/null 2>&1
SINCE=$(date '+%Y-%m-%d %H:%M:%S'); sudo systemctl restart drywake-tunnel
URL=
for i in $(seq 40); do URL=$(sudo journalctl -u drywake-tunnel --since "$SINCE" --no-pager | grep -oE 'https://[a-z0-9-]+\.trycloudflare\.com' | tail -1 || true); [ -n "$URL" ] && break; sleep 1; done
for s in drywake-game drywake-web drywake-tunnel; do echo "$s: $(systemctl is-active $s || true)"; done
free -m | sed -n 2p
[ -n "$URL" ] && echo "GAME ADDRESS: $URL" || { echo "No address yet. Log:"; sudo journalctl -u drywake-tunnel -n 15 --no-pager; }
