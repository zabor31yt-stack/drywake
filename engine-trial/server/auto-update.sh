#!/bin/bash
# Makes the server install new versions by itself. Run once as root: auto-update.sh setup <git commit or branch>
# Every two minutes the server looks at the latest GitHub release. If it is not the installed one, it downloads the
# package, checks the checksum and runs the server's own copy of install.sh, never a script from the package.
# To go back to an older version, delete the newer release or mark the older one as latest.
set -euo pipefail
REPO=https://github.com/zabor31yt-stack/drywake
BASE=${DRYWAKE_RELEASES:-$REPO/releases}
HOME_DIR=/usr/local/lib/drywake; STATE=/var/lib/drywake-update; WEB=/opt/drywake/web
get() { curl -fsSL --retry 3 --connect-timeout 15 "$@"; }

setup() {
  [ "$(id -u)" = 0 ] || { echo "Run as root."; exit 1; }
  local ref=${1:?commit or branch} raw key=/opt/drywake/game/Workspace/TutorialChannel.key t
  raw=${DRYWAKE_RAW:-https://raw.githubusercontent.com/zabor31yt-stack/drywake/$ref/engine-trial/server}
  for c in curl tar xz flock sha256sum python3; do command -v $c >/dev/null || { echo "Missing: $c"; exit 1; }; done
  if [ ! -s /etc/drywake/channel.key ]; then
    { [ -f $key ] && [ ! -L $key ]; } || { echo "The game is not installed here yet."; exit 1; }
    install -d -m 700 /etc/drywake; install -m 600 $key /etc/drywake/channel.key
  fi
  t=$(mktemp -d); get -o "$t/install.sh" "$raw/install.sh"; get -o "$t/auto-update.sh" "$raw/auto-update.sh"
  bash -n "$t/install.sh"; bash -n "$t/auto-update.sh"
  install -d -m 755 $HOME_DIR $STATE; install -m 755 "$t/install.sh" "$t/auto-update.sh" $HOME_DIR/; rm -rf "$t"
  cat > /etc/systemd/system/drywake-update.service <<U
[Unit]
Description=Install a new Drywake version from GitHub
After=network-online.target
Wants=network-online.target
[Service]
Type=oneshot
ExecStart=/bin/bash $HOME_DIR/auto-update.sh check
TimeoutStartSec=20min
U
  cat > /etc/systemd/system/drywake-update.timer <<U
[Unit]
Description=Look for a new Drywake version
[Timer]
OnBootSec=2min
OnUnitInactiveSec=2min
[Install]
WantedBy=timers.target
U
  systemctl daemon-reload; systemctl enable drywake-update.timer >/dev/null 2>&1; systemctl restart drywake-update.timer
  systemctl is-active --quiet drywake-update.timer || { echo "The timer did not start."; exit 1; }
  echo "AUTO-UPDATE IS ON"
}

# the result is public at /version.txt, so it can be checked from anywhere
report() { [ -d $WEB ] && printf 'installed: %s\nlast try: %s\n' "$(cat $STATE/installed 2>/dev/null || echo 'by hand')" "$1" > $WEB/version.txt || true; }

check() {
  local info tag sum t code
  exec 8>$STATE/lock; flock -n 8 || { echo "Another check is running."; exit 0; }
  code=$(curl -sSL --connect-timeout 15 --max-time 60 --max-filesize 1000 -o $STATE/latest -w '%{http_code}' "$BASE/latest/download/update.txt") || { echo "GitHub does not answer, next try in two minutes."; exit 0; }
  [ "$code" = 404 ] && { echo "No releases yet."; exit 0; }
  [ "$code" = 200 ] || { echo "GitHub answered $code."; exit 0; }
  info=$(cat $STATE/latest); tag=${info%% *}; sum=${info##* }
  [[ $tag =~ ^v[0-9]{1,5}(\.[0-9]{1,5})?$ && $sum =~ ^[0-9a-f]{64}$ ]] || { echo "Strange update.txt, ignored."; exit 1; }
  [ "$info" = "$(cat $STATE/seen 2>/dev/null)" ] && exit 0
  t=$(mktemp -d /var/tmp/drywake.XXXXXX); trap "rm -rf '$t'" EXIT
  get --max-time 900 --max-filesize 300000000 -o "$t/p.tar.xz" "$BASE/download/$tag/drywake-server.tar.xz" || { echo "Download failed, next try in two minutes."; exit 0; }
  # from here on one try per release: a bad package must not restart the game again and again
  echo "$info" > $STATE/seen
  if ! echo "$sum  $t/p.tar.xz" | sha256sum -c --quiet; then report "$tag, wrong checksum"; exit 1; fi
  mkdir "$t/x"
  if tar xJf "$t/p.tar.xz" -C "$t/x" --no-same-owner --no-same-permissions && /bin/bash $HOME_DIR/install.sh "$t/x/drywake-server"; then
    echo "$tag" > $STATE/installed; report "$tag, ok"; echo "Installed $tag"
  else report "$tag, failed, previous version kept"; echo "Not installed: $tag"; exit 1; fi
}

case "${1:-}" in setup) setup "${2:-}";; check) check;; *) echo "auto-update.sh setup <ref> | check"; exit 1;; esac
