# Table for the art switch: which uploaded picture is what. Holds sizes, checksums and names only, no pictures
import sys,json,re
from PIL import Image
A='art2/'
def h(im):
    b=im.convert('RGBA').tobytes();k=2166136261
    for i in range(0,len(b),388):
        if b[i+3]:
            for j in range(4):k=((k^b[i+j])*16777619)&0xffffffff
    return k
T=[]
f=json.loads('['+open(A+'figs.json').read().replace(' ',',')+']')
for i in range(0,len(f),7):
    look,n,w,hh,ox,oy,k=f[i:i+7]
    for s in range(0,n,13):
        im=Image.open(A+f'f{k}_{s//13}.png');c=min(13,n-s);assert im.size==(c*w,hh*6);T.append([im.width,im.height,h(im),'f',look,s,c,w,hh,ox,oy])
for y in range(5):
    for x in range(8):im=Image.open(A+f'g{x}_{y}.png');T.append([im.width,im.height,h(im),'g',x*400,y*400])
g={'__name__':'m'};sys.argv=['x','plan']
try:exec(open('map2.py').read(),g)
except SystemExit:pass
O=g['O'];t=list(map(int,open(A+'town.json').read().split()));assert t[1]==len(O);seen={}
for i,o in enumerate(O):
    im,x,y=t[2+i*9:5+i*9]
    if im in seen:continue
    seen[im]=1;p=Image.open(A+f'o{im}.png');T.append([p.width,p.height,h(p),'o',o['t'],im,round((o['x']-x/10)*1.5),round((o['y']-y/10)*1.5)])
open('look.json','w').write(json.dumps(T,separators=(',',':')));print(len(T),'rows',sorted({r[4] for r in T if r[3]=='o'}),'same hash',len(T)-len({tuple(r[:3]) for r in T}))
