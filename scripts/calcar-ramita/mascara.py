import os
import sys, numpy as np
from PIL import Image
from scipy import ndimage as ndi
a=np.asarray(Image.open(sys.argv[1]).convert('RGB')).astype(float)
lum=0.3*a[...,0]+0.59*a[...,1]+0.11*a[...,2]
T,D,S,SIG,DIL,MIN=map(float,sys.argv[2:8])
sm=ndi.gaussian_filter(lum,SIG)
base=ndi.binary_fill_holes(ndi.binary_opening(sm>T,iterations=2))
rim=(sm-ndi.uniform_filter(sm,int(S)))>D
rim=ndi.binary_dilation(rim,iterations=int(DIL))
core=base&~rim
core=ndi.binary_opening(core,iterations=4)
lab,n=ndi.label(core)
sizes=ndi.sum(core,lab,range(1,n+1))
keep=np.zeros(n+1,bool); keep[1:]=sizes>MIN
core=keep[lab]
core=ndi.binary_fill_holes(core)
out=ndi.binary_dilation(core,iterations=int(DIL)+2)&base
Image.fromarray((out*255).astype('uint8')).save(sys.argv[8])
print(n,keep.sum())
