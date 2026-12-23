import json,math,collections
m=json.load(open('raw/meta.json'));C,Rw=m['COLS'],m['ROWS'];N=C*Rw
cen=m['cen'];block=m['block'];edge=m['edge'];SEG=m['SEG']
DIR=[[[1,0],[0,1],[-1,1],[-1,0],[-1,-1],[0,-1]],[[1,0],[1,1],[0,1],[-1,0],[0,-1],[1,-1]]]
def nb(n,d):
    c,r=n%C,n//C;q=DIR[r&1][d];a,b=c+q[0],r+q[1];return -1 if a<0 or b<0 or a>=C or b>=Rw else b*C+a
def eng(n):
    c,r=n%C,n//C;hx=(r-(r&1))//2-c+98;return hx,r-hx//2+49
def segD(x,y,a,b):
    dx,dy=b[0]-a[0],(b[1]-a[1])*2;L=dx*dx+dy*dy;t=0 if not L else max(0,min(1,((x-a[0])*dx+(y-a[1])*2*dy)/L));return math.hypot(x-a[0]-t*dx,(y-a[1])*2-t*dy)
blk=[bool(b) for b in block]
keep=set([m['spawn'],m['clinic']]+[x['n'] for x in m['npcs']]+[x['n'] for x in m['foes']])
def wd(n):return min(segD(*cen[n],a,b) for a,b in SEG)
# thin walls: turn blocked borders into blocked hexes
pairs=[(n,nb(n,d)) for n in range(N) if edge[n] and not blk[n] for d in range(6) if edge[n]>>d&1 and nb(n,d)>=0 and not blk[nb(n,d)]]
cnt=0
for a,b in sorted(pairs,key=lambda p:min(wd(p[0]),wd(p[1]))):
    if blk[a] or blk[b]:continue
    k=min((a,b),key=lambda n:(n in keep,wd(n)));blk[k]=True;cnt+=1
def flood(s):
    q=[s];S={s}
    while q:
        n=q.pop()
        for d in range(6):
            k=nb(n,d)
            if k>=0 and not blk[k] and k not in S:S.add(k);q.append(k)
    return S
S=flood(m['spawn']);old=set(m['reach'])
print('thin fixed',cnt,'reach',len(old),'->',len(S),'lost',len(old-S-{n for n in old if blk[n]}),'gained',len(S-old))
for x in m['npcs']+m['foes']+[{'n':m['clinic'],'name':'clinic'}]:
    if x['n'] not in S:print('LOST',x['name'],x['n'],blk[x['n']])
for x,y,nm in m['loots']:
    ok=any(math.hypot(cen[n][0]-x,(cen[n][1]-y)*2)<66 for n in S);print(nm,ok) if not ok else 0
for h in m['houses']:
    ins=[n for n in S if (lambda u,v:h[0]<u<h[2] and h[1]<v<h[3])(((cen[n][0]-1600)/24+cen[n][1]/12)/2,(cen[n][1]/12-(cen[n][0]-1600)/24)/2)];print(h[4],'inside hexes',len(ins))
need=[n for n in range(N) if n not in S and any(nb(n,d) in S for d in range(6))]
tall=[n for n in need if wd(n)<17]
print('block items',len(need),'tall',len(tall))
o=['[ProtoMap]','$Name = DrywakeTown','$Text engl = "Drywake"','$Text russ = "Drywake"','Size = 172 162','WorkHex = %d %d'%eng(m['spawn']),'']
T=set(tall);i=1
for n in need:
    x,y=eng(n);assert 0<x<171 and 0<y<161,(x,y)
    o+=['[$Name/Item]','$Id = %d'%i,'$Proto = %s'%('BlockTall' if n in T else 'BlockLow'),'Hex = %d %d'%(x,y),''];i+=1
open('DrywakeTown.fomap','w').write('\n'.join(o))
json.dump({'need':need},open('need.json','w'))
