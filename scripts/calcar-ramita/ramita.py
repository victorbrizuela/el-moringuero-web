import os
import json, numpy as np
from PIL import Image
from scipy import ndimage as ndi
V=3
m=np.asarray(Image.open(os.environ.get('RAMITA_DIR','.')+'/r2.png'))>127
E=25
seeds=ndi.binary_erosion(m,iterations=E)
sl,ns=ndi.label(seeds)
dist,idx=ndi.distance_transform_edt(sl==0,return_indices=True)
own=sl[idx[0],idx[1]]; own[~m]=0
# rachis fit
a=np.asarray(Image.open(os.environ.get('RAMITA_DIR','.')+'/pin_full.jpg').convert('RGB')).astype(float)
r,g,b=a[...,0],a[...,1],a[...,2]
st=(r-b>30)&(r>50)
ys,xs=np.nonzero(st)
sel=(ys>150*V)&(abs((xs/V)-(110+(ys/V)*0.75))<40)
c=np.polyfit(ys[sel],xs[sel],2)
Y0=int(__import__('sys').argv[1])*V; Y1=505*V
yy=np.linspace(Y0,Y1,60); rach=np.stack([np.polyval(c,yy),yy],1)
tip_r=rach[-1]
def near(p):
    d=np.hypot(rach[:,0]-p[0],rach[:,1]-p[1]); i=d.argmin(); return rach[i],i,d[i]
leaves=[]
for k in range(1,ns+1):
    yk,xk=np.nonzero(own==k)
    if len(yk)<8000: continue
    cx,cy=xk.mean()/V,yk.mean()/V
    if cy<150 or cx<150: continue
    P=np.stack([xk,yk],1).astype(float); C=P.mean(0)
    U,S,Vt=np.linalg.svd(P-C,full_matrices=False); ax=Vt[0]; mn=Vt[1]
    pa=(P-C)@ax; pm=(P-C)@mn
    e1=C+ax*np.percentile(pa,99.7); e2=C+ax*np.percentile(pa,0.3)
    # base = end closer to rachis
    if near(e1)[2]<near(e2)[2]: base,tip=e1,e2
    else: base,tip=e2,e1
    u=(tip-base); Lk=np.hypot(*u); u/=Lk; nrm=np.array([-u[1],u[0]])
    t=((P-base)@u)/Lk; s=(P-base)@nrm
    # half-widths per side measured in 10 bins
    bins=np.linspace(0,1,11); wl=[];wr=[]
    for i in range(10):
        q=(t>=bins[i])&(t<bins[i+1])
        wl.append(np.percentile(s[q],99) if q.sum()>50 and (s[q]>0).any() else 0)
        wr.append(-np.percentile(s[q],1) if q.sum()>50 and (s[q]<0).any() else 0)
    leaves.append(dict(base=base,tip=tip,L=Lk,u=u,n=nrm,wl=max(wl),wr=max(wr),cx=cx,cy=cy))
print(len(leaves),[(int(l['cx']),int(l['cy']),int(l['L']/V),int(l['wl']/V),int(l['wr']/V)) for l in leaves])
# smooth leaflet outline
def outline(l,N=28):
    W=(l['wl']+l['wr'])/2
    wl=0.5*W+0.5*l['wl']; wr=0.5*W+0.5*l['wr']   # soften asymmetry
    ts=np.linspace(0,1,N)
    prof=np.sin(np.pi*ts**1.2)**0.62
    left=[l['base']+l['u']*l['L']*t+l['n']*wl*p for t,p in zip(ts,prof)]
    right=[l['base']+l['u']*l['L']*t-l['n']*wr*p for t,p in zip(ts,prof)]
    return np.array(left+right[::-1][1:-1])
# terminal: the one whose base is nearest tip_r
# normalize
v=rach[-1]-rach[0]; ang=np.arctan2(v[0],-v[1]); ca,sa=np.cos(-ang),np.sin(-ang)
import math; json.dump({'ang':math.degrees(ang),'x0':float(rach[0][0]),'y0':float(rach[0][1])},open(os.environ.get('RAMITA_DIR','.')+'/xf.json','w'))
Ln=100.0; sc=Ln/np.hypot(*v)
xf=json.load(open(os.environ.get('RAMITA_DIR','.')+'/xf.json')); xf['sc']=float(sc); json.dump(xf,open(os.environ.get('RAMITA_DIR','.')+'/xf.json','w'))
def norm(P):
    Q=np.asarray(P,float)-rach[0]
    return np.stack([Q[:,0]*ca-Q[:,1]*sa,Q[:,0]*sa+Q[:,1]*ca],1)*sc
def fm(P): return 'M'+' '.join(f'{x:.1f} {y:.1f}' for x,y in P)+'Z'
order=sorted(range(len(leaves)),key=lambda i: near(leaves[i]['base'])[1])
term=leaves[order[-1]]; ti=near(term['base'])[1]; rach=rach[:ti+1]
tA=[];tB=[]
raq_extra=''
for j,i in enumerate(order):
    l=leaves[i]; P=norm(outline(l))
    (tA if j%2==0 else tB).append(fm(P))
    rp=near(l['base'])[0]; a2,b2=norm([rp,l['base']]); vv=b2-a2; ln=np.hypot(*vv)
    if ln>0.3:
        uu=vv/ln; nn=np.array([-uu[1],uu[0]])*0.7
        raq_extra+=fm([a2+nn,b2+nn*0.7,b2-nn*0.7,a2-nn])
rN=norm(rach); n=len(rN)
tg=np.gradient(rN,axis=0); tg/=np.linalg.norm(tg,axis=1)[:,None]; nr=np.stack([-tg[:,1],tg[:,0]],1)
w=np.linspace(2.4,0.8,n); w[0:3]=[3.0,2.6,2.4]
raq=fm(np.concatenate([rN+nr*w[:,None],(rN-nr*w[:,None])[::-1]]))+raq_extra
th=np.linspace(0,2*np.pi,16,endpoint=False); raq+=fm(np.stack([rN[0][0]+2.0*np.cos(th),rN[0][1]+2.0*np.sin(th)],1))
allP=np.concatenate([norm(outline(l)) for l in leaves])
print('bbox',allP.min(0).round(1),allP.max(0).round(1))
json.dump({'raquis':raq,'tonoA':' '.join(tA),'tonoB':' '.join(tB)},open(os.environ.get('RAMITA_DIR','.')+'/pinna-norm.json','w'))
print('bytes',len(raq)+len(' '.join(tA))+len(' '.join(tB)))
