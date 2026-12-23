# Figures into sheets for the game, single files for the library page, faces for the start page
import numpy as np,os,struct,sys
from PIL import Image
F='/home/claude/figures/';O='/home/claude/port/art2/';L='/home/claude/lib/art/';WEB='/home/claude/port/faces/';os.makedirs(WEB,exist_ok=True);os.makedirs(L,exist_ok=True)
W,H=144,132
LOOK={0:'f0_0',1:'f1_0',2:'f2_0',3:'f0_1',4:'f0_2',5:'f1_1',6:'f3_0',10:'f1_0',11:'f3_1',12:'f0_3',13:'f2_1',14:'f2_0',20:'ssmall',21:'sbig'}
def raw(n):
    N=19 if n[0]=='s' else 39;b=open(F+n+'.raw','rb').read();assert len(b)==W*N*H*6*4,n;return N,np.frombuffer(b,np.uint8).reshape(H*6,W*N,4).copy()
def quant(a,k=160):
    al=a[...,3];sh=(al>0)&(al<255);solid=al==255
    im=Image.fromarray(a[...,:3]);m=a[solid];pal=Image.fromarray(m[:len(m)//64*64,:3].reshape(-1,64,3)).quantize(k,method=Image.MEDIANCUT)
    rgb=np.array(im.quantize(palette=pal,dither=1).convert('RGB'));rgb[sh]=(26,19,12);rgb[al==0]=0;al=np.where(sh,(al//15)*15,al).astype(np.uint8);return np.dstack([rgb,al])
def cells(a,N,fr,x0,y0,x1,y1):return np.concatenate([np.concatenate([a[r*H+y0:r*H+y1,f*W+x0:f*W+x1] for f in fr],1) for r in range(6)],0)
done={};txt=[];fb=[f for f in LOOK.values() if os.path.exists(F+f+'.raw') and f[0]=='f'][0];k=0
for f in os.listdir(O):
    if f[0]=='f':os.remove(O+f)
for look,n in LOOK.items():
    folk=10<=look<=14;src=n if os.path.exists(F+n+'.raw') and (n[0]=='s' or os.path.getsize(F+n+'.raw')==W*39*H*24) else fb
    if src!=n:print('missing',n)
    if src not in done:
        N,a=raw(src);a=quant(a);done[src]=(N,a)
        if src==n:Image.fromarray(a).save(L+n+'.webp',lossless=True,quality=60,method=4)
    N,a=done[src];fr=[0] if folk else range(N);al=a[...,3].reshape(6,H,N,W)[:,:,list(fr)];ys=np.where(al.any(axis=(0,2,3)))[0];xs=np.where(al.any(axis=(0,1,2)))[0];x0,x1,y0,y1=xs[0],xs[-1]+1,ys[0],ys[-1]+1
    fr=list(fr)
    for s in range(0,len(fr),13):Image.fromarray(cells(a,N,fr[s:s+13],x0,y0,x1,y1)).save(O+f'f{k}_{s//13}.png',optimize=True)
    txt+=[look,len(fr),x1-x0,y1-y0,W//2-x0,H-36-y0 if 0 else (H-24)-y0,k];k+=1
    if look<6:
        c=Image.fromarray(a[2*H:3*H,0:W]);c=c.crop((W//2-30,2,W//2+34,H-14));c.save(WEB+f'face{look}.png')
open(O+'figs.json','w').write(' '.join(map(str,txt)));print(txt);print('figures KB',sum(os.path.getsize(O+f) for f in os.listdir(O) if f[0]=='f')//1024)
for i in range(5):
    b=open(F+f'sc/i{i}','rb').read();w,h,_,_=struct.unpack('4i',b[:16]);im=Image.frombytes('RGBA',(w,h),b[16:16+w*h*4]);im=im.crop(im.getbbox());q=88/max(im.size);im=im.resize((round(im.width*q),round(im.height*q)),Image.LANCZOS);c=Image.new('RGBA',(96,96));c.paste(im,((96-im.width)//2,(96-im.height)//2));c.save(O+f'i{i}.png')
for d in ['m%d'%i for i in range(7)]+['d%d'%i for i in range(7)]+['n%d'%i for i in range(5)]+['c0','c1']:Image.open(f'/home/claude/port/art/{d}.png').save(L+d+'.webp',lossless=True)
