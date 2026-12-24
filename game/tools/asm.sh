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
      // one density for the whole visit, counted for the full screen: the engine cannot change it on the way
      var cap = 2200;
      try { cap = +localStorage.getItem('dw.cap') || cap; } catch (e) {}
      var fixed = Math.max(1, Math.min(real, 2, cap / Math.max(screen.width, screen.height, 1)));
      // a slow computer gets fewer pixels on the next visit
      document.addEventListener('dw-alive', function () {
        var from = 0, n = 0, bad = 0, warm = performance.now() + 6000, told = false;
        requestAnimationFrame(function tick(t) {
          if (told) { return; }
          requestAnimationFrame(tick);
          if (document.hidden || t < warm) { from = t; n = 0; return; }
          n++;
          if (t - from < 4000) { return; }
          bad = n * 1000 / (t - from) < 35 ? bad + 1 : 0; from = t; n = 0;
          if (bad > 1 && cap > 1300 && fixed > 1) {
            told = true;
            try { localStorage.setItem('dw.cap', cap > 1700 ? 1700 : 1300); } catch (e) { return; }
            var d = document.createElement('button');
            d.type = 'button'; d.textContent = 'Slow picture? Press to load a lighter one';
            d.style.cssText = 'position:fixed;left:50%;top:54px;transform:translateX(-50%);z-index:8;padding:8px 14px;font:15px/1.2 sans-serif;color:#e9dfcd;background:rgba(24,19,15,.9);border:1px solid #f0b45a;cursor:pointer';
            d.onclick = function () { location.reload(); };
            document.body.append(d); setTimeout(function () { d.remove(); }, 20000);
          }
        });
      }, { once: true });
      function k() { return fixed; }
      // the engine asks for the density on its own, so it must get the same number
      Object.defineProperty(window, 'devicePixelRatio', { configurable: true, get: k });
      Object.defineProperty(Module, 'foScreenWidth', { enumerable: true, get: function () { return Math.round(innerWidth * k()); } });
      Object.defineProperty(Module, 'foScreenHeight', { enumerable: true, get: function () { return Math.round(innerHeight * k()); } });
      // the engine is one step late after the window changes: tell it twice more
      // the Mac opens full screen with an animation of many sizes, so count from the last of them
      var later = [];
      function nudge() {
        later.forEach(clearTimeout);
        later = [80, 350, 900, 1600].map(function (ms) { return setTimeout(function () { window.dispatchEvent(new Event('resize')); }, ms); });
      }
      window.addEventListener('resize', function (e) { if (e.isTrusted) { nudge(); } });
      document.addEventListener('fullscreenchange', nudge);
      document.addEventListener('webkitfullscreenchange', nudge);
    })();
'''+k2)
k3="if (event.key === 'F8') {";assert s.count(k3)==1;s=s.replace(k3,"if (event.key === 'F8' && event.ctrlKey) {",1)
open(p,'w').write(s)
P
du -sh $B/web $B/game
cp /home/claude/port/faces/*.png $B/web/

cd /home/claude/port && python3 lookmap.py | tail -1 && cp look.js look.json cursors.js sound.js $B/web/
