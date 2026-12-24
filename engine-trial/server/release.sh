#!/bin/bash
# Publishes a built package as a GitHub release; the server installs it within a few minutes.
# ONLY after the author said yes to this version. Usage: release.sh v13 drywake-update-13.tar.xz "What changed" [--dry-run]
# The repository is public: the secret channel key is taken out and replaced by its fingerprint.
set -euo pipefail
TAG=$1; PACK=$(realpath "$2"); NOTES=$3; DRY=${4:-}
REPO=zabor31yt-stack/drywake; KEY=game/Workspace/TutorialChannel.key
[[ $TAG =~ ^v[0-9]{1,5}(\.[0-9]{1,5})?$ ]] || { echo "Version must look like v13 or v13.1"; exit 1; }
T=$(mktemp -d); trap 'rm -rf "$T"' EXIT; mkdir "$T/x"
tar xJf "$PACK" -C "$T/x"; S=$T/x/drywake-server
[ -s "$S/$KEY" ] || { echo "No channel key in the package, nothing to take the fingerprint of."; exit 1; }
sha256sum "$S/$KEY" | cut -d' ' -f1 > "$S/channel-key.sha256"; SECRET=$(tr -d '\n' < "$S/$KEY"); rm -r "$S/game/Workspace"
# the library is updated more often than the game: always ship the one from this checkout, not the one packed with the game
LIB=$(cd "$(dirname "$0")/../../library" && pwd)
rm -rf "$S/web/frames"; mkdir -p "$S/web/frames"; cp "$LIB/phone/index.html" "$S/web/frames/"; cp -r "$LIB/art" "$S/web/frames/"
(cd "$S/web/frames" && sha256sum -c --quiet "$LIB/phone/files.sha256") || { echo "The library does not match its list of checksums."; exit 1; }
rm -f "$S/install.sh"   # the server uses its own copy
if grep -rqF -e "$SECRET" "$S"; then echo "The secret key is still somewhere in the package."; exit 1; fi
BAD=$(find "$S" -iregex '.*\.\(key\|pem\|dat\|frm\|acm\|zip\|env\)'); [ -z "$BAD" ] || { echo "These files must not be public:"; echo "$BAD"; exit 1; }
XZ_OPT=-9 tar cJf "$T/drywake-server.tar.xz" -C "$T/x" --owner=0 --group=0 drywake-server
echo "$TAG $(sha256sum "$T/drywake-server.tar.xz" | cut -d' ' -f1)" > "$T/update.txt"
ls -la "$T"/*.*; cat "$T/update.txt"
if [ "$DRY" = --dry-run ]; then cp "$T/drywake-server.tar.xz" "$T/update.txt" .; echo "Dry run: nothing published."; exit 0; fi
# a draft first: the server must not see a release without its files
ID=$(gh api "repos/$REPO/releases" -f tag_name="$TAG" -f target_commitish="$(git rev-parse HEAD)" -f name="Drywake $TAG" -f body="$NOTES" -F draft=true --jq .id)
for f in drywake-server.tar.xz update.txt; do
  gh api -X POST "https://uploads.github.com/repos/$REPO/releases/$ID/assets?name=$f" -H "Content-Type: application/octet-stream" --input "$T/$f" --jq '.name + " " + .state'
done
gh api -X PATCH "repos/$REPO/releases/$ID" -F draft=false -f make_latest=true --jq .html_url
