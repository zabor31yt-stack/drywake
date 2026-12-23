import json,glob,os,zlib,math
from PIL import Image
import numpy as np
R='raw/';OUT='art/';os.makedirs(OUT,exist_ok=True)
for f in glob.glob(OUT+'*'):os.remove(f)
m=json.load(open(R+'meta.json'));tot=0
def q(im,n):
    a=np.array(im.convert('RGBA'));al=a[...,3]
    al=np.where(al<10,0,np.where(al>245,255,(al//16)*17)).astype('uint8')
    rgb=Image.fromarray(a[...,:3]).quantize(n,method=Image.MEDIANCUT,dither=0).convert('RGB');b=np.array(rgb);b[al==0]=0
    return Image.fromarray(np.dstack([b,al]))
def save(im,name):
    global tot
    im.save(OUT+name);z=len(zlib.compress(im.tobytes(),9));tot+=z;return z
g=Image.open(R+'ground.png').convert('RGB').quantize(56,method=Image.MEDIANCUT,dither=0).convert('RGBA')
TS=400;gz=0
for y in range(0,1800,TS):
    for x in range(0,3200,TS):gz+=save(g.crop((x,y,min(x+TS,3200),min(y+TS,1800))),f'g{x//TS}_{y//TS}.png')
print('ground',gz/1e6)
# objects, trimmed
off=[]
for i,o in enumerate(m['objs']):
    im=q(Image.open(f'{R}o{i}.png'),40 if o['w']*o['h']<9000 else 96);bb=im.getbbox() or (0,0,1,1);im=im.crop(bb);save(im,f'o{i}.png');off.append([bb[0]/1.5,bb[1]/1.5,im.width/1.5,im.height/1.5])
print('objs',(tot-gz)/1e6);t=tot
for f in sorted(glob.glob(R+'[mdnc]*.png')):
    if 'meta' in f:continue
    save(q(Image.open(f),64),os.path.basename(f))
print('people',(tot-t)/1e6,'total',tot/1e6)
json.dump(off,open('off.json','w'))
# scene data for the client script
keys=sorted(m['strips'],key=lambda s:s[3]);L=[]
ob=[]
for o,(x,y,w,h) in zip(m['objs'],off):ob+=[round((o['x']+x)*10),round((o['y']+y)*10),round(w*10),round(h*10),o['house'],o['front'],o['roof'],o['fade']]
st=[];n=0
for oi,sx,sw,key in keys:
    o=m['objs'][oi];x,y,w,h=off[oi];a=max(sx,x);b=min(sx+sw,x+w)
    if b-a<.3:continue
    st+=[oi,round(key*10),round((o['x']+a)*10),round((o['x']+b)*10),round((a-x)/w*10000),round((b-x)/w*10000)];n+=1
ho=[round(v*100) for h in m['houses'] for v in h[:4]]
fi=[round(v) for f in m['fires'] for v in f]
lines=[len(off),*ob,n,*st,len(m['houses']),*ho,len(m['fires']),*fi]
open(OUT+'town.json','w').write(' '.join(map(str,lines)))
print('strips',n,'ints',len(lines))
