# assemble deployable folder from fresh packages
B=/home/claude/fo/dep/drywake-server; W=/tmp/wpk2/FOMM-Client--Web; S=/tmp/spk2/FOMM-Server--Linux
rm -rf $B/game/Resources && cp -r $S/Resources $B/game/ && cp $S/FOMM_Server $B/game/server
cp $W/FOMM_Client.js $W/FOMM_Client.wasm $W/Resources* $W/index.html $B/web/
cp /home/claude/port/start.html $B/web/; A=/home/claude/fo/engine/Examples/MinimalMultiplayer/Art/Town; cp $A/SairaSemi*.ttf $B/web/saira.ttf; cp $A/SairaSten*.ttf $B/web/stencil.ttf
python3 - <<'P'
import re
p='/home/claude/fo/dep/drywake-server/web/index.html';s=open(p).read();shim=open('/home/claude/port/shim.html').read()
k="  <script type='text/javascript'>\n    var statusElement";assert k in s
s=s.replace(k,shim+k,1);s=re.sub(r'<title>.*?</title>','<title>Drywake</title>\n  <meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover">',s,1)
s=s.replace('min-height: 100%;\n      background: rgb(0, 0, 0);','min-height: 100%;\n      overflow: hidden;\n      touch-action: none;\n      color: #b5a68f;\n      font-family: sans-serif;\n      background: rgb(24, 19, 15);',1)
k2="    Module.setStatus('Downloading...');";assert s.count(k2)==1
s=s.replace(k2,'''    // the game fills the whole window, sharp on dense screens but never wider than 2200 pixels
    (function () {
      var real = window.devicePixelRatio || 1;
      function k() { return Math.max(1, Math.min(real, 2, 2200 / Math.max(innerWidth, innerHeight))); }
      // the engine asks for the density on its own, so it must get the same number
      Object.defineProperty(window, 'devicePixelRatio', { configurable: true, get: k });
      Object.defineProperty(Module, 'foScreenWidth', { enumerable: true, get: function () { return Math.round(innerWidth * k()); } });
      Object.defineProperty(Module, 'foScreenHeight', { enumerable: true, get: function () { return Math.round(innerHeight * k()); } });
      // the engine is one step late after the window changes: tell it twice more
      var again = 0;
      window.addEventListener('resize', function () {
        if (again > 0) { return; }
        again = 1;
        setTimeout(function () { var left = 2; (function go() { window.dispatchEvent(new Event('resize')); if (--left > 0) { setTimeout(go, 250); } else { again = 0; } })(); }, 80);
      });
    })();
'''+k2)
open(p,'w').write(s)
P
du -sh $B/web $B/game
cp /home/claude/port/faces/*.png $B/web/

cd /home/claude/port && python3 lookmap.py | tail -1 && cp look.js look.json $B/web/
