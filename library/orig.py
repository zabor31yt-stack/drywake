import sys,json;sys.path.insert(0,'/tmp')
from meas import *
PAIR=dict(f0_0='hmlthr',f1_0='hmjmps',f2_0='hmwarr',f0_1='hmmetl',f0_2='hmcmbt',f1_1='hmbjmp',f3_0='hmmaxx',f0_3='nmgrch',f3_1='nmpeas',f2_1='nmdocc',sbig='mascrp',ssmall='mascp2')
MAN=[['aa'],['ab'],['at'],['hh'],['hj'],['hi'],['ao'],['ak'],['al'],['ba']];BUG=[['aa'],['ab'],['aq'],['ao'],['ba']]
def hh(k):
    R=frm(k)[3];return [int(np.any(R[d][0][0],1).sum()) for d in range(6)],[int(np.any(R[d][0][0],0).sum()) for d in range(6)]
out={}
for o in sorted(set(PAIR.values())|{'nmwarr'}):
    if o+'aa' not in N:print('none',o);continue
    h,w=hh(o+'aa');mv=[]
    for a in (BUG if o[0]+o[1]=='ma' else MAN):
        c=next((x for x in a if o+x in N),None);mv.append([frm(o+c)[2],frm(o+c)[0]] if c else None)
    
    if mv[-1] is None:q=('mascp2' if o[:2]=='ma' else 'hmwarr')+'ba';mv[-1]=[frm(q)[2],frm(q)[0]]
    out[o]=dict(h=round(sum(h)/6),w=round(sum(w)/6),mv=mv);print(o,out[o])
json.dump(out,open('/home/claude/lib/orig.json','w'))
