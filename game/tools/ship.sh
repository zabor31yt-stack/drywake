# package server + web client into /tmp/t (test copy)
export FO_EMSDK=/home/claude/fo/emsdk FO_WORKSPACE=/home/claude/fo EM_CACHE=/home/claude/fo/emcache PATH=/home/claude/fo/conda/root/envs/em/bin:$PATH
cd /home/claude/fo/engine/Examples/MinimalMultiplayer; H=$(cat Build/linux/Baking/Resources.build-hash)
rm -rf /tmp/spk2 /tmp/wpk2
python3 ../../BuildTools/package.py -maincfg $PWD/FOnlineMinimalMultiplayer.fomain -buildhash $H -devname FOMM -nicename "Drywake" -target Server -platform Linux -arch x64 -pack Raw -config "" -input $PWD/Build/si -output /tmp/spk2 2>&1 | tail -3
python3 ../../BuildTools/package.py -maincfg $PWD/FOnlineMinimalMultiplayer.fomain -buildhash $H -devname FOMM -nicename "Drywake" -target Client -platform Web -arch wasm -pack Raw -config "" -input $PWD/Build/wi -output /tmp/wpk2 2>&1 | tail -3
find /tmp/spk2 /tmp/wpk2 -type f -size +50k | xargs ls -la
