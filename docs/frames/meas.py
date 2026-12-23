import zipfile,struct,sys,collections
import numpy as np
D='/home/claude/cvet/fonline-tla/Resources/DataPacks/'
Z=[zipfile.ZipFile(D+f'fo_art_critters_{c}.zip') for c in 'hnm'];N={}
for z in Z:
    for n in z.namelist():
        k=n.lower().split('/')[-1]
        if k.endswith('.frm'):N[k[:-4]]=(z,n)
def frm(k):
    z,n=N[k];b=z.read(n);fps,act,cnt=struct.unpack('>HHH',b[4:10]);o=struct.unpack('>6I',b[34:58]);sx=struct.unpack('>6h',b[10:22]);sy=struct.unpack('>6h',b[22:34]);R=[]
    for d in range(6):
        p=62+o[d];L=[];x,y=sx[d],sy[d]
        for i in range(cnt):
            w,h,s,ox,oy=struct.unpack('>HHIhh',b[p:p+12]);x+=ox;y+=oy;L.append((np.frombuffer(b[p+12:p+12+s],np.uint8).reshape(h,w),x,y));p+=12+s
        R.append(L)
    return fps or 10,act,cnt,R
if __name__=='__main__':
    for who in ['hmjmps','hmwarr','hmlthr','hmmaxx','hfprim','nmwarr','nmpeas','nmgrch','mascrp','mascp2']:
        r=[]
        for a in ['aa','ab','at','ha','hb','hj','hh','hi','hc','ao','ap','aq','ak','al','ba','bb','ch','ra']:
            if who+a not in N:continue
            fps,act,c,R=frm(who+a);im=R[2][0][0];r.append(f'{a}:{c}к@{fps}/act{act}')
        im=[x[0][0] for x in frm(who+'aa')[3]];hh=[]
        print(who,'stand h',[int(np.any(m,1).sum()) for m in im],'w',[m.shape[1] for m in im]);print('   ',' '.join(r))
    for a in ['ab','at','hb']:
        fps,act,c,R=frm('hmjmps'+a);print(a,'travel per dir',[(L[-1][1],L[-1][2]) for L in R], 'steps d2',[(x,y) for _,x,y in R[2]])
