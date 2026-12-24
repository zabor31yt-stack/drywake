# Figures into sheets for the game, single files for the library page, faces for the start page
import numpy as np,os,struct,sys
from PIL import Image
F='/home/claude/figures/';O='/home/claude/port/art2/';L='/home/claude/lib/art/';WEB='/home/claude/port/faces/';os.makedirs(WEB,exist_ok=True);os.makedirs(L,exist_ok=True)
W,H=144,132
LOOK={0:'f0_0',1:'f1_0',2:'f2_0',3:'f0_1',4:'f0_2',5:'f1_1',6:'f3_0',10:'f1_0',11:'f3_1',12:'f0_3',13:'f2_1',14:'f2_0',20:'ssmall',21:'sbig'}
# frames in each movement, the same as in the original
MAN=[12,8,10,4,5,3,6,9,11,11];BUG=[11,8,11,6,8]
def raw(n):
    b=open(F+n+'.raw','rb').read();w,h,base=(288,264,72) if n[0]=='s' else (144,132,24);N=len(b)//(w*h*24);return N,w,h,h-base,np.frombuffer(b,np.uint8).reshape(h*6,w*N,4).copy()
# bare-handed set of the heroes: numbers of the movements in the game and their frames
BARE=[(10,11),(11,12),(12,8),(13,10),(14,6)]
def quant(a,k=160):
    al=a[...,3];sh=(al>0)&(al<255);solid=al==255
    im=Image.fromarray(a[...,:3]);m=a[solid];pal=Image.fromarray(m[:len(m)//64*64,:3].reshape(-1,64,3)).quantize(k,method=Image.MEDIANCUT)
    rgb=np.array(im.quantize(palette=pal,dither=1).convert('RGB'));rgb[sh]=(26,19,12);rgb[al==0]=0;al=np.where(sh,(al//15)*15,al).astype(np.uint8);return np.dstack([rgb,al])
for f in os.listdir(O):
    if f[0]=='f':os.remove(O+f)
for f in os.listdir(L):os.remove(L+f)
done={};txt=[];meta={};k=0
for look,n in LOOK.items():
    if not os.path.exists(F+n+'.raw'):print('missing',n);continue
    if n not in done:
        N,w,h,foot,a=raw(n);a=quant(a);done[n]=(N,w,h,foot,a);bare=None
        if look<7:b=quant(raw(n+'_b')[4]);done[n+'_b']=b;bare=b.reshape(6,h,47,w,4)[:,:,:11].reshape(6*h,11*w,4)
        if bare is not None:a=np.concatenate([a,bare],axis=1);N+=11
        c=a.reshape(6,h,N,w,4);al=c[...,3]>0;xs=np.where(al.any(axis=(0,1,2)))[0];ys=np.where(al.any(axis=(0,2,3)))[0];x0,x1,y0,y1=xs[0],xs[-1]+1,ys[0],ys[-1]+1
        t=c[:,y0:y1,:,x0:x1].reshape((y1-y0)*6,N*(x1-x0),4);
        # the page wants pictures under 8000 px wide: movements one under another
        cnt=(BUG if n[0]=='s' else MAN+[11]) if N>12 else [12];W1=x1-x0;H1=y1-y0;S=np.zeros((H1*6*len(cnt),W1*max(cnt),4),np.uint8);p=0
        for m,q in enumerate(cnt):S[m*H1*6:(m+1)*H1*6,:q*W1]=t[:,p*W1:(p+q)*W1];p+=q
        Image.fromarray(S).save(L+n+'.webp',lossless=True,quality=60,method=4);meta[n]=dict(w=int(W1),h=int(H1),ox=int(w//2-x0),oy=int(foot-y0),n=cnt)
    N,w,h,foot,a=done[n];folk=10<=look<=14;p=0
    for m,q in enumerate((BUG if n[0]=='s' else MAN) if not folk else [12]):
        c=a.reshape(6,h,N,w,4)[:,:,p:p+q];p+=q;al=c[...,3]>0;xs=np.where(al.any(axis=(0,1,2)))[0];ys=np.where(al.any(axis=(0,2,3)))[0];x0,x1,y0,y1=xs[0],xs[-1]+1,ys[0],ys[-1]+1
        if folk:x0-=1 # keeps this sheet distinct from the hero's one
        Image.fromarray(c[:,y0:y1,:,x0:x1].reshape((y1-y0)*6,q*(x1-x0),4)).save(O+f'f{k}.png',optimize=True)
        txt+=[look,m,q,int(x1-x0),int(y1-y0),int(w//2-x0),int(foot-y0),k];k+=1
    if look<7:
        b=done[n+'_b'];p=0
        for m,q in BARE:
            c=b.reshape(6,h,47,w,4)[:,:,p:p+q];p+=q;al=c[...,3]>0;xs=np.where(al.any(axis=(0,1,2)))[0];ys=np.where(al.any(axis=(0,2,3)))[0];x0,x1,y0,y1=xs[0],xs[-1]+1,ys[0],ys[-1]+1
            Image.fromarray(c[:,y0:y1,:,x0:x1].reshape((y1-y0)*6,q*(x1-x0),4)).save(O+f'f{k}.png',optimize=True)
            txt+=[look,m,q,int(x1-x0),int(y1-y0),int(w//2-x0),int(foot-y0),k];k+=1
        c=Image.fromarray(a[2*h:3*h,0:w]);c=c.crop((w//2-30,2,w//2+34,h-14));c.save(WEB+f'face{look}.png')
open(O+'figs.json','w').write(' '.join(map(str,txt)));import json;json.dump(meta,open('/home/claude/lib/ours.json','w'));print(k,'sheets, KB',sum(os.path.getsize(O+f) for f in os.listdir(O) if f[0]=='f')//1024,'page KB',sum(os.path.getsize(L+f) for f in os.listdir(L))//1024,'texture MB',sum(txt[i+2]*txt[i+3]*txt[i+4]*24 for i in range(0,len(txt),8))/1e6)
for i in range(5):
    b=open(F+f'sc/i{i}','rb').read();w,h,_,_=struct.unpack('4i',b[:16]);im=Image.frombytes('RGBA',(w,h),b[16:16+w*h*4]);im=im.crop(im.getbbox());q=88/max(im.size);im=im.resize((round(im.width*q),round(im.height*q)),Image.LANCZOS);c=Image.new('RGBA',(96,96));c.paste(im,((96-im.width)//2,(96-im.height)//2));c.save(O+f'i{i}.png')
