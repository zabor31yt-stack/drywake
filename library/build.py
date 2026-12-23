# page.tpl + measured numbers -> index.html
import json,numpy as np
from PIL import Image
m=json.load(open('/home/claude/lib/ours.json'))
for k,c in m.items():
    a=np.array(Image.open(f'/home/claude/lib/art/{k}.webp'))[...,3]==255;H=[];W=[]
    for d in range(6):
        q=a[d*c['h']:(d+1)*c['h'],:c['w']];H.append(np.where(q.any(1))[0].ptp() if hasattr(np.ndarray,'ptp') else np.ptp(np.where(q.any(1))[0]));W.append(np.ptp(np.where(q.any(0))[0]))
    c['sh']=round((sum(H)/6+1)/1.5);c['sw']=round((sum(W)/6+1)/1.5)
o=json.load(open('/home/claude/lib/orig.json'))
s=open('/home/claude/lib/page.tpl').read().replace('__SOUND__',open('/home/claude/port/sound.js').read()).replace('__CURSORS__',open('/home/claude/port/cursors.js').read()).replace('__OURS__',json.dumps(m,separators=(',',':'))).replace('__ORIG__',json.dumps(o,separators=(',',':')))
open('/home/claude/lib/index.html','w').write(s);print({k:(c['sh'],c['sw']) for k,c in m.items()})
