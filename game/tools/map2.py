# Drywake, the headland: layout, blocked hexes, painted ground and scenery sprites. Own layout, own art
import math,random,json,struct,subprocess,os,sys,zlib
import numpy as np
from PIL import Image
SE=.4337;W,H=3200,1800;C,Rw=99,148;N=C*Rw;A=.7
random.seed(41);rnd=random.uniform
F='/home/claude/figures/';OUT='/home/claude/port/art2/';os.makedirs(OUT,exist_ok=True);os.makedirs(F+'sc',exist_ok=True)
cen=[((n%C)*32+(n//C&1)*16+16,(n//C)*12+12) for n in range(N)]
O=[] # type,z,ang,x,y,extra
def put(t,x,y,z=1,a=0,**k):O.append(dict(t=t,x=x,y=y,z=z,a=a,**k));return O[-1]
HOUSE=[]
def loc(x,y,a,lx,ly):c,s=math.cos(a),math.sin(a);return x+lx*c-ly*s,y-(lx*s+ly*c)*SE
# --- the shelter in the cliff
put('shelter',760,300);
for x,y,z in((585,300,1),(935,296,1.05),(430,340,.9),(1090,330,.85),(1230,280,.95),(290,400,.95),(1400,250,.8)):put('cliff',x,y,z,rnd(-.12,.12))
# --- the stone head, the way down
put('head',1010,640,1,-.95);put('torch',905,610);put('torch',1120,690)
# --- trader on the left
put('stall',560,650,1,-.75);put('tent',400,600,1.05,-.6);put('crate',476,720,1,.5);put('crate',500,742,.8,.2);put('barrel',640,590);put('barrel',660,602);put('chest',455,668,1,-.7,loot='Trader chest')
# --- village
for x,y,z,a in((1390,640,1.1,-1.3),(1650,560,1,-1.7),(1240,900,1.05,-.4),(1450,1130,1.15,1.4),(1800,1140,1,2.4)):put('hut',x,y,z,a)
put('well',1560,860,1,.6);put('totem',1420,840,1,-1.1);put('totem',1690,935,1,-2)
for x,y in((1490,740),(1700,800),(1340,1010),(1620,1050),(1960,980)):put('torch',x,y)
for x,y,z,a in((1180,1060,120,-.5),(1270,1190,120,-.25),(1420,1262,120,0),(1580,1262,120,.05),(1980,1190,120,.5),(1160,760,110,1.1),(1900,520,120,-.3),(1770,470,120,-.1)):put('fence',x,y,z,a)
for x,y in((1520,600),(1536,612),(1310,1030),(1880,1080)):put('barrel',x,y)
for x,y,z in((1300,830,1),(1700,1180,1),(1722,1196,.8),(1560,1160,.9)):put('crate',x,y,z,rnd(0,1.5))
put('chest',1330,690,1,-.9,loot='Hut chest')
# --- the bar: a shack you can walk into
def house(x,y,w,d,name):
    h=len(HOUSE);HOUSE.append((x,y,w/2,d/2));hw,hd=w/2,d/2
    def wall(lx,ly,L,side,front):
        a=A+(math.pi/2 if side else 0);px,py=loc(x,y,A,lx,ly);put('wall',px,py,L,a,house=h,front=front)
    g=33 # half of the doorway
    wall(0,hd,w,0,0);wall(hw,0,d,1,0);wall(-hw,0,d,1,1)
    L=(w-g*2)/2;wall(-hw+L/2,-hd,L,0,1);wall(hw-L/2,-hd,L,0,1)
    px,py=loc(x,y,A,0,0);O.append(dict(t='roof',x=px,y=py,z=w,a=A,roof=h,low=py+(hd*math.cos(A)+hw*math.sin(A))*SE+4))
    return lambda lx,ly:loc(x,y,A,lx,ly)
p=house(1880,770,230,166,'bar')
x,y=p(50,28);put('counter',x,y,90,A+math.pi/2)
for lx,ly in((-62,24),(-30,-34)):x,y=p(lx,ly);put('table',x,y)
x,y=p(94,58);put('barrel',x,y)
# --- raider thicket in the north-east
for i in range(17):a=i*.37;r=rnd(70,150);put('bush',2420+math.cos(a*17/2.7)*r,470+math.sin(a*17/2.7)*r*.5,rnd(.9,1.5))
put('tent',2520,400,.95,-2.2);put('chest',2470,452,1,-1.2,loot='Raider stash');fire=[(2430,480)]
for x,y,z in((2300,390,2.6),(2620,480,2.4),(2560,560,1.6)):put('rock',x,y,z)
fire+= [(1500,960)]
# --- scorpion ground in the east and south
put('ribs',2520,1080,1,.25);put('ribs',900,1290,.8,-.4)
for x,y,z in((2360,960,2.4),(2700,1010,2.8),(2420,1240,2.2),(2690,1220,2.6),(2200,1130,1.8),(700,1200,2.2),(1080,1370,2.4),(820,1430,1.9)):put('rock',x,y,z)
SPOT=dict(spawn=(760,392),clinic=(1335,975),trader=(600,684),bar=p(76,30),healer=(1300,945),elder=(1452,872),keeper=(838,378),small=[(980,1330),(860,1230)],big=[(2540,1140)],raider=[(2410,440)])
PATHS=[[(760,380),(800,500),(930,590),(1130,720),(1330,770),(1500,880)],[(620,690),(780,640),(930,600)],[(1500,880),(1700,870),(1870,860),(1900,820)],[(1500,900),(1370,1090),(1150,1230),(960,1300)],[(1900,880),(2150,930),(2350,1080),(2540,1140)],[(1700,850),(2050,640),(2300,520),(2420,480)]]
def seg(x,y,a,b):
    dx,dy=b[0]-a[0],(b[1]-a[1])*2;L=dx*dx+dy*dy;t=max(0,min(1,((x-a[0])*dx+(y-a[1])*2*dy)/L));return math.hypot(x-a[0]-t*dx,(y-a[1])*2-t*dy)
pathD=lambda x,y:min(seg(x,y,q[i],q[i+1]) for q in PATHS for i in range(len(q)-1))
spots=[v for v in SPOT.values() if isinstance(v,tuple)]+sum([v for v in SPOT.values() if isinstance(v,list)],[])+fire
def clear(x,y,r):return pathD(x,y)>r+34 and all(math.hypot(x-o['x'],(y-o['y'])*2.3)>r+(o['z'] if o['t'] in('wall','fence') else 85 if o['t'] in('cliff','shelter','roof') else 46) for o in O) and all(math.hypot(x-a,(y-b)*2.3)>r+40 for a,b in spots)
# rim of the map
for i in range(120):
    a=i/120*6.2832;x=1600+math.cos(a)*rnd(1500,1590);y=930+math.sin(a)*rnd(800,860)
    if 40<y<1790 and clear(x,y,14):put('rock',x,y,rnd(1.3,3.2))
n=0
while n<62:
    x,y=rnd(120,3080),rnd(330,1700);z=rnd(.45,1.5)
    if clear(x,y,20*z):put('rock',x,y,z);n+=1
n=0
while n<70:
    x,y=rnd(150,3050),rnd(330,1690)
    if clear(x,y,14):put('bush',x,y,rnd(.55,1.2));n+=1
n=0
while n<22:
    x,y=rnd(150,3050),rnd(380,1680)
    if clear(x,y,20):put('tree',x,y,rnd(.8,1.35));n+=1
# --- footprints: circle radius or half sizes, and whether shots are stopped
def foot(o):
    t,z=o['t'],o['z']
    return {'rock':(13*z,None,z>=1.5),'cliff':((96,34),None,1),'shelter':((56,34),(0,8),1),'head':(36,None,1),'hut':(29*z,None,1),'tent':(30*z,None,1),'barrel':(9,None,0),'crate':(12*z,None,0),'chest':(12,None,0),
      'stall':((14,36),None,0),'well':(26,None,0),'fence':((z/2,4),None,0),'wall':((z/2,4),None,1),'tree':(6,None,0),'totem':(7,None,0),'torch':(4,None,0),'ribs':((56*z,9),None,0),'counter':((8,z/2),None,0),'table':(16,None,0),'bed':((20,8),None,0)}.get(t)
def inside(o,f,x,y,pad):
    dx,dy=x-o['x'],-(y-o['y'])/SE;c,s=math.cos(o['a']),math.sin(o['a']);lx,ly=dx*c+dy*s,-dx*s+dy*c
    if f[1]:lx-=f[1][0];ly-=f[1][1]
    if isinstance(f[0],tuple):
        pd=13 if o['t'] in('wall','fence') else pad;qx=abs(lx)-f[0][0]-(2 if o['t']=='wall' else 0 if o['t']=='fence' else pad*.6);qy=abs(ly)-f[0][1]-pd;return qx<0 and qy<0
    return math.hypot(lx,ly)<f[0]+pad
blk=[0]*N
for o in O:
    f=foot(o)
    if not f:continue
    R=(max(f[0]) if isinstance(f[0],tuple) else f[0])+60
    for r in range(max(0,int((o['y']-R)/12)-1),min(Rw,int((o['y']+R)/12)+2)):
        for c in range(max(0,int((o['x']-R)/32)-1),min(C,int((o['x']+R)/32)+2)):
            n=r*C+c
            if inside(o,f,*cen[n],8):blk[n]=max(blk[n],2 if f[2] else 1)
for n in range(N):
    x,y=cen[n]
    if x<60 or x>W-60 or y<40 or y>H-40 or math.hypot((x-1600)/1560,(y-930)/850)>1:blk[n]=2
DIR=[[[1,0],[0,1],[-1,1],[-1,0],[-1,-1],[0,-1]],[[1,0],[1,1],[0,1],[-1,0],[0,-1],[1,-1]]]
def nb(n,d):
    c,r=n%C,n//C;q=DIR[r&1][d];a,b=c+q[0],r+q[1];return -1 if a<0 or b<0 or a>=C or b>=Rw else b*C+a
def hexof(x,y):return min(range(N),key=lambda n:(cen[n][0]-x)**2+4*(cen[n][1]-y)**2)
def eng(n):c,r=n%C,n//C;hx=(r-(r&1))//2-c+98;return hx,r-hx//2+49
def flood(s):
    q=[s];S={s}
    while q:
        n=q.pop()
        for d in range(6):
            k=nb(n,d)
            if k>=0 and not blk[k] and k not in S:S.add(k);q.append(k)
    return S
sp=hexof(*SPOT['spawn']);assert not blk[sp],'spawn blocked';S=flood(sp);hx={}
for k,v in SPOT.items():
    L=v if isinstance(v,list) else [v];hx[k]=[]
    for q in L:
        n=hexof(*q)
        if n not in S:
            near=min(S,key=lambda m:(cen[m][0]-q[0])**2+4*(cen[m][1]-q[1])**2);print('moved',k,round(math.hypot(cen[near][0]-q[0],2*(cen[near][1]-q[1]))));n=near
        hx[k].append(eng(n))
for o in O:
    if 'loot' in o:
        m=min(S,key=lambda m:(cen[m][0]-o['x'])**2+5*(cen[m][1]-o['y'])**2);assert math.hypot(cen[m][0]-o['x'],2*(cen[m][1]-o['y']))<64,o['loot'];hx.setdefault('chests',[]).append(eng(hexof(o['x'],o['y'])))
bx=[n for n in S if (lambda l:abs(l[0])<HOUSE[0][2]-8 and abs(l[1])<HOUSE[0][3]-8)((lambda dx,dy:(dx*math.cos(A)+dy*math.sin(A),-dx*math.sin(A)+dy*math.cos(A)))(cen[n][0]-HOUSE[0][0],-(cen[n][1]-HOUSE[0][1])/SE))]
print('reach',len(S),'inside bar',len(bx));assert len(bx)>12
print(json.dumps(hx));json.dump(hx,open('/home/claude/port/spots.json','w'))
need=[n for n in range(N) if n not in S and any(nb(n,d) in S for d in range(6))]
L=['[ProtoMap]','$Name = DrywakeTown','$Text engl = "Drywake"','$Text russ = "Drywake"','Size = 172 162','WorkHex = %d %d'%eng(sp),'']
for i,n in enumerate(need):
    x,y=eng(n);assert 0<x<171 and 0<y<161,(x,y);L+=['[$Name/Item]','$Id = %d'%(i+1),'$Proto = %s'%('BlockTall' if blk[n]>1 else 'BlockLow'),'Hex = %d %d'%(x,y),'']
open('/home/claude/port/DrywakeTown2.fomap','w').write('\n'.join(L));print('blocks',len(need),'tall',sum(blk[n]>1 for n in need),'objects',len(O))
if len(sys.argv)>1 and sys.argv[1]=='plan':
    from PIL import ImageDraw
    im=Image.new('RGB',(1600,900),(150,128,92));d=ImageDraw.Draw(im)
    for n in range(N):
        x,y=cen[n][0]/2,cen[n][1]/2;d.rectangle((x-7,y-2,x+7,y+2),fill=(90,60,40) if blk[n]>1 else (200,120,60) if blk[n] else (150,128,92) if n in S else (60,60,90))
    for k,v in SPOT.items():
        for q in (v if isinstance(v,list) else [v]):d.ellipse((q[0]/2-4,q[1]/2-4,q[0]/2+4,q[1]/2+4),fill=(0,255,120))
    im.save('/tmp/look/plan.png');sys.exit()
# --- render every distinct solid once
R=[];key={}
for o in O:
    t=o['t'];z=o['z'];a=o['a'];sd=random.randrange(1,7 if t in('rock','bush','tree') else 5)
    if t in('rock','bush','tree','cliff'):z=round(z*5)/5 or .4;a=[.3,1.5,2.7,4.1][random.randrange(4)] if t!='cliff' else 0
    if t in('barrel','torch','well','table'):a=0
    k=(t,round(z,2),round(a,2),sd);
    if t in('torch','well','head','shelter','hut','tent','stall','totem','ribs','chest','counter','wall'):k=k[:3]+(1,)
    if k not in key:key[k]=len(key);R.append('%s %g %g %d sc/m%d'%(t,k[1],k[2],k[3],key[k]))
    o['im']=key[k];
    if t in('rock','bush','tree','cliff'):o['z']=k[1]
print('distinct',len(R))
if '--keep' not in sys.argv:
    r=subprocess.run([F+'scn'],input='\n'.join(R)+'\n',text=True,cwd=F,capture_output=True);print(r.stderr[-300:]);assert r.returncode==0
spr=[]
for i in range(len(R)):
    b=open(F+'sc/m%d'%i,'rb').read();w,h,x0,y0=struct.unpack('4i',b[:16]);im=np.frombuffer(b[16:16+w*h*4],np.uint8).reshape(h,w,4).copy();sh=np.frombuffer(b[16+w*h*4:],np.uint8).reshape(h,w);im[...,:3]=(im[...,:3]*.9).astype(np.uint8);spr.append((im,sh,x0/100,y0/100))
# --- ground
rs=np.random.RandomState(5)
def noise(cell,oct=4):
    out=np.zeros((H,W),np.float32);amp=1;tot=0
    for _ in range(oct):
        g=rs.rand(int(H*2/cell)+3,int(W/cell)+3).astype(np.float32);im=Image.fromarray(g).resize((int(g.shape[1]*cell),int(g.shape[0]*cell/2)),Image.BICUBIC);out+=np.asarray(im)[:H,:W]*amp;tot+=amp;amp*=.55;cell=max(2,cell/2.2)
    return out/tot
a,b,c=noise(420),noise(90),noise(12,2);yy,xx=np.mgrid[0:H,0:W].astype(np.float32)
col=np.array([134,112,78],np.float32)*(.72+.42*a[...,None]+.26*b[...,None]);col+=np.array([-14,-10,-2],np.float32)*np.clip((b-.52)*9,0,1)[...,None]
pd=np.full((H,W),1e9,np.float32)
for q in PATHS:
    for i in range(len(q)-1):
        A_,B_=q[i],q[i+1];dx,dy=B_[0]-A_[0],(B_[1]-A_[1])*2;t=np.clip(((xx-A_[0])*dx+(yy-A_[1])*2*dy)/(dx*dx+dy*dy),0,1);pd=np.minimum(pd,np.hypot(xx-A_[0]-t*dx,(yy-A_[1])*2-t*dy))
vd=np.hypot(xx-1540,(yy-890)*2);k=np.clip(1-(np.minimum(pd,np.maximum(vd-170,0))-26-34*b)/30,0,1)[...,None];col=col*(1-k*.42)+np.array([98,78,54],np.float32)*(k*.42)*(.8+.4*b[...,None])
crack=np.abs(noise(70,3)-.5);col*=1-.34*np.clip(1-crack*85,0,1)[...,None]*np.clip((a-.42)*5,0,1)[...,None]*(1-k)
col*=.88+.24*c[...,None];col+=rs.normal(0,4.2,(H,W,1))
for _ in range(5200):
    x,y=rs.randint(4,W-6),rs.randint(4,H-5);s=rs.randint(1,4);v=rs.uniform(.75,1.35);col[y:y+max(1,s//2+1),x:x+s+1]*=v;col[y+s//2+1,x+1:x+s+2]*=.6
# bar floor
hxx,hyy,hw,hd=HOUSE[0];dx,dy=xx-hxx,-(yy-hyy)/SE;lx,ly=dx*math.cos(A)+dy*math.sin(A),-dx*math.sin(A)+dy*math.cos(A);fl=(abs(lx)<hw)&(abs(ly)<hd);pl=np.floor(ly/9);bd=np.abs(ly/9-pl-.5)>.44;tone=.75+.35*((np.sin(pl*12.9898)*43758.5)%1);f=np.stack([96*tone,70*tone,48*tone],-1)*(.85+.3*c[...,None]);f[bd]*=.5;col[fl]=f[fl]
# shadows of everything, then the faint hex grid
sha=np.zeros((H,W),np.float32)
for o in O:
    if o['t']=='roof':continue
    im,sh,x0,y0=spr[o['im']];s=Image.fromarray(sh).resize((round(sh.shape[1]/1.5),round(sh.shape[0]/1.5)),Image.BILINEAR);s=np.asarray(s,np.float32)/255;x,y=round(o['x']+x0),round(o['y']+y0);h_,w_=s.shape;X0,Y0=max(0,x),max(0,y);X1,Y1=min(W,x+w_),min(H,y+h_)
    if X1>X0 and Y1>Y0:sha[Y0:Y1,X0:X1]=np.maximum(sha[Y0:Y1,X0:X1],s[Y0-y:Y1-y,X0-x:X1-x])
col*=1-.46*sha[...,None]
from PIL import ImageDraw
g=Image.new('L',(W*2,H*2),0);d=ImageDraw.Draw(g)
for n in range(N):
    x,y=cen[n];q=[(x+u,y+v) for u,v in((0,-8),(16,-4),(16,4),(0,8),(-16,4),(-16,-4))]
    for i in range(3):d.line([(q[i][0]*2,q[i][1]*2),(q[i+1][0]*2,q[i+1][1]*2)],fill=255,width=2)
g=np.asarray(g.resize((W,H),Image.BOX),np.float32)[...,None]/255;col*=1-.22*g
GR=Image.fromarray(np.clip(col,0,255).astype(np.uint8));GR.save('/tmp/look/ground.png')
# --- write the art pack
for f_ in os.listdir(OUT):
    if f_[0] in 'go' or f_=='town.json':os.remove(OUT+f_)
q=GR.quantize(120,method=Image.MEDIANCUT,dither=1).convert('RGBA')
for y in range(0,H,400):
    for x in range(0,W,400):q.crop((x,y,min(x+400,W),min(y+400,H))).save(OUT+f'g{x//400}_{y//400}.png')
def quant(a,n):
    al=a[...,3];al=np.where(al<10,0,np.where(al>245,255,(al//16)*17)).astype('uint8');rgb=np.array(Image.fromarray(a[...,:3]).quantize(n,method=Image.MEDIANCUT,dither=1).convert('RGB'));rgb[al==0]=0;return Image.fromarray(np.dstack([rgb,al]))
trim=[]
for i,(im,sh,x0,y0) in enumerate(spr):
    p_=quant(im,96 if im.shape[0]*im.shape[1]<60000 else 160);bb=p_.getbbox();p_=p_.crop(bb);p_.save(OUT+f'o{i}.png');trim.append((x0+bb[0]/1.5,y0+bb[1]/1.5,p_.width/1.5,p_.height/1.5))
def low(o,X):
    if 'low' in o:return o['low']
    f=foot(o)
    if not f:return o['y']+4
    if isinstance(f[0],tuple):
        ox,oy=f[1] or (0,0);P=[loc(o['x'],o['y'],o['a'],ox+i*f[0][0],oy+j*f[0][1]) for i,j in((-1,-1),(1,-1),(1,1),(-1,1))];X=min(max(X,min(p[0] for p in P)+.5),max(p[0] for p in P)-.5);m=-1
        for i in range(4):
            a_,b_=P[i],P[(i+1)%4]
            if (a_[0]-X)*(b_[0]-X)<=0 and a_[0]!=b_[0]:m=max(m,a_[1]+(b_[1]-a_[1])*(X-a_[0])/(b_[0]-a_[0]))
        return m
    t=min(1,abs(X-o['x'])/f[0]);return o['y']+f[0]*SE*math.sqrt(1-t*t)
ob=[];st=[]
for i,o in enumerate(O):
    x0,y0,w,h=trim[o['im']];x,y=o['x']+x0,o['y']+y0;fade=1 if o['t'] in('rock','cliff','hut','tent','head','tree','bush','stall','totem','shelter') and h>38 else 0
    ob+=[o['im'],round(x*10),round(y*10),round(w*10),round(h*10),o.get('house',-1),o.get('front',0),o.get('roof',-1),fade]
    step=24 if w>64 and 'low' not in o else w;sx=0
    while sx<w-.2:
        sw=min(step,w-sx);st.append((i,round(low(o,x+sx+sw/2)*10),round((x+sx)*10),round((x+sx+sw)*10),round(sx/w*10000),round((sx+sw)/w*10000)));sx+=sw
st.sort(key=lambda s:s[1])
ho=[round(v*10) for h in HOUSE for v in h];fi=[round(v) for f_ in fire for v in f_]
json.dump(0,open(OUT+'x','w'));os.remove(OUT+'x')
open(OUT+'town.json','w').write(' '.join(map(str,[len(spr),len(O),*ob,len(st),*sum(map(list,st),[]),len(HOUSE),*ho,len(fire),*fi])))
# picture of the whole map
P=GR.convert('RGBA')
for s in sorted(range(len(O)),key=lambda i:low(O[i],O[i]['x'])):
    o=O[s];i=Image.open(OUT+f"o{o['im']}.png");i=i.resize((round(i.width/1.5),round(i.height/1.5)),Image.LANCZOS);x0,y0,_,_=trim[o['im']];P.alpha_composite(i,(max(0,round(o['x']+x0)),max(0,round(o['y']+y0)))) if o['x']+x0>=0 and o['y']+y0>=0 else None
P.convert('RGB').save('/tmp/look/map.png');P.convert('RGB').resize((1600,900),Image.LANCZOS).save('/tmp/look/map_s.png');print('strips',len(st),'art',sum(os.path.getsize(OUT+f_) for f_ in os.listdir(OUT))//1024,'KB')
