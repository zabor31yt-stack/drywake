#!/bin/bash
# Puts the frame library from one commit on the game server, page /frames/. The game is not stopped.
# Usage: update-library.sh COMMIT
set -euo pipefail
C=${1:?commit}; [[ $C =~ ^[0-9a-f]{40}$ ]] || { echo "Give the full commit id."; exit 1; }
WEB=${WEB:-/opt/drywake/web}; FROM=${FROM:-https://raw.githubusercontent.com/zabor31yt-stack/drywake/$C/library}; URL=${URL:-http://127.0.0.1:8080/frames/}
[ -d "$WEB" ] || { echo "The game is not installed here."; exit 1; }
T=$(mktemp -d); trap 'rm -rf "$T"' EXIT
get() { curl -fsSL --retry 3 --max-time 120 "$FROM/$1" -o "$T/$2"; }
get phone/files.sha256 files.sha256
mkdir -p "$T/new/art"
while read -r _ f; do
  [[ $f =~ ^(index\.html|art/[a-z0-9_]+\.webp)$ ]] || { echo "Unexpected file: $f"; exit 1; }
  if [ "$f" = index.html ]; then get phone/index.html new/index.html; else get "$f" "new/$f"; fi
done < "$T/files.sha256"
(cd "$T/new" && sha256sum -c --quiet ../files.sha256) || { echo "Files are damaged, nothing changed."; exit 1; }
sudo rm -rf "$WEB/frames.new" "$WEB/frames.old"
sudo cp -r "$T/new" "$WEB/frames.new"; sudo chown -R root:root "$WEB/frames.new"; sudo chmod -R a+rX "$WEB/frames.new"
[ ! -d "$WEB/frames" ] || sudo mv "$WEB/frames" "$WEB/frames.old"
sudo mv "$WEB/frames.new" "$WEB/frames"
if curl -fsS --max-time 10 "$URL" | cmp -s - "$T/new/index.html"; then sudo rm -rf "$WEB/frames.old"; echo "LIBRARY UPDATED"; exit 0; fi
echo "The page does not answer, the previous library is back."
sudo rm -rf "$WEB/frames"; [ ! -d "$WEB/frames.old" ] || sudo mv "$WEB/frames.old" "$WEB/frames"
exit 1
